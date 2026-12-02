import React, { useEffect, useRef, useState } from "react";
import { Room, RoomEvent, Track } from "livekit-client";
import { getSdkConfig } from "../services/api.js";

function getDefaultDateTimeLocal() {
  const d = new Date(Date.now() + 60 * 60 * 1000);
  d.setMinutes(0, 0, 0);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function HuddleWidget({
  publicKey,
  sessionToken,
  apiBaseUrl = "",
  meetingCode: initialMeetingCode = "",
  initialView = "lobby",
  mode = "modal",
  onEvent,
  onClose,
}) {
  const [meetingCode, setMeetingCode] = useState(initialMeetingCode);
  const [phase, setPhase] = useState(initialView === "schedule" ? "schedule" : "lobby"); // schedule | lobby | connecting | active
  const [error, setError] = useState("");
  const [micEnabled, setMicEnabled] = useState(true);
  const [camEnabled, setCamEnabled] = useState(true);
  const [meetingInfo, setMeetingInfo] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [elapsedSec, setElapsedSec] = useState(0);

  // Schedule form state
  const [schedTitle, setSchedTitle] = useState("Technical Interview");
  const [schedDatetime, setSchedDatetime] = useState(getDefaultDateTimeLocal);
  const [schedParticipants, setSchedParticipants] = useState("");
  const [schedDescription, setSchedDescription] = useState("");
  const [schedSubmitting, setSchedSubmitting] = useState(false);
  const [scheduledMeeting, setScheduledMeeting] = useState(null);

  const previewVideoRef = useRef(null);
  const previewStreamRef = useRef(null);
  const roomRef = useRef(null);
  const tileMediaRef = useRef(new Map());

  const emit = (type, detail = {}) => {
    if (typeof onEvent === "function") {
      onEvent({ type, detail });
    }
  };

  const widgetFetch = async (url, init = {}) => {
    const activeToken = () => getSdkConfig().sessionToken || sessionToken;
    const doFetch = (token) =>
      fetch(url, {
        ...init,
        headers: {
          ...init.headers,
          "X-Api-Key": publicKey,
          Authorization: `Bearer ${token}`,
        },
      });

    let res = await doFetch(activeToken());
    if (res.status === 401 && typeof getSdkConfig().refreshSession === "function") {
      try {
        const nextToken = await getSdkConfig().refreshSession();
        if (nextToken) {
          res = await doFetch(nextToken);
        }
      } catch {
        // Fall through with original 401 response
      }
    }
    return res;
  };

  // Start local camera preview in lobby
  useEffect(() => {
    if (phase !== "lobby") return;
    let cancelled = false;

    navigator.mediaDevices
      ?.getUserMedia({ video: camEnabled, audio: micEnabled })
      .then((stream) => {
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        previewStreamRef.current = stream;
        if (previewVideoRef.current) {
          previewVideoRef.current.srcObject = stream;
        }
      })
      .catch(() => {
        setError("Camera or microphone access is blocked. Allow access in browser settings and retry.");
      });

    return () => {
      cancelled = true;
      if (previewStreamRef.current) {
        previewStreamRef.current.getTracks().forEach((t) => t.stop());
        previewStreamRef.current = null;
      }
    };
  }, [phase, camEnabled, micEnabled]);

  // Call timer
  useEffect(() => {
    if (phase !== "active") return;
    const id = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [phase]);

  const syncParticipants = (room) => {
    const list = [];
    const pushParticipant = (p, isLocal) => {
      list.push({
        sid: p.sid,
        identity: p.identity,
        name: p.name || p.identity,
        isSpeaking: p.isSpeaking,
        isLocal,
        participant: p,
      });
    };
    pushParticipant(room.localParticipant, true);
    room.remoteParticipants.forEach((p) => pushParticipant(p, false));
    setParticipants(list);
  };

  const attachTracks = (room) => {
    const attachParticipant = (p) => {
      const container = tileMediaRef.current.get(p.sid);
      if (!container) return;
      p.trackPublications.forEach((pub) => {
        if (pub.track && (pub.track.kind === Track.Kind.Video || pub.track.kind === Track.Kind.Audio)) {
          const alreadyAttached = pub.track.attachedElements.some((el) => container.contains(el));
          if (!alreadyAttached) {
            const el = pub.track.attach();
            if (pub.track.kind === Track.Kind.Video) {
              el.style.width = "100%";
              el.style.height = "100%";
              el.style.objectFit = "cover";
            }
            container.appendChild(el);
          }
        }
      });
    };
    attachParticipant(room.localParticipant);
    room.remoteParticipants.forEach(attachParticipant);
  };

  useEffect(() => {
    if (roomRef.current && phase === "active") {
      attachTracks(roomRef.current);
    }
  }, [participants, phase]);

  const handleScheduleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSchedSubmitting(true);

    try {
      const base = apiBaseUrl.replace(/\/$/, "");
      const emails = schedParticipants
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const res = await widgetFetch(`${base}/api/v1/sdk/meetings/schedule/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: schedTitle.trim(),
          description: schedDescription.trim(),
          datetime: new Date(schedDatetime).toISOString(),
          participant_emails: emails,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || data.detail || "Unable to schedule interview.");
      }

      setScheduledMeeting(data.meeting);
      emit("scheduled", { meeting: data.meeting });
    } catch (err) {
      setError(err.message || "Failed to schedule interview.");
      emit("error", { message: err.message });
    } finally {
      setSchedSubmitting(false);
    }
  };

  const handleJoin = async () => {
    setError("");
    setPhase("connecting");

    try {
      const base = apiBaseUrl.replace(/\/$/, "");
      const res = await widgetFetch(`${base}/api/v1/sdk/meetings/${encodeURIComponent(meetingCode)}/join/`, {
        method: "GET",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || data.detail || "Unable to join meeting.");
      }

      setMeetingInfo(data.meeting);
      const room = new Room({ adaptiveStream: true, dynacast: true });
      roomRef.current = room;

      room
        .on(RoomEvent.ParticipantConnected, () => syncParticipants(room))
        .on(RoomEvent.ParticipantDisconnected, () => syncParticipants(room))
        .on(RoomEvent.TrackSubscribed, () => syncParticipants(room))
        .on(RoomEvent.LocalTrackPublished, () => syncParticipants(room))
        .on(RoomEvent.ActiveSpeakersChanged, () => syncParticipants(room))
        .on(RoomEvent.Disconnected, () => {
          emit("left", { meetingCode });
          setPhase("lobby");
        });

      const lkUrl = (getSdkConfig().enabled && getSdkConfig().livekitUrl) || data.livekit_url;
      await room.connect(lkUrl, data.livekit_token);
      await room.localParticipant.setCameraEnabled(camEnabled);
      await room.localParticipant.setMicrophoneEnabled(micEnabled);

      syncParticipants(room);
      setPhase("active");
      emit("joined", { meetingCode, meeting: data.meeting });
    } catch (err) {
      setError(err.message || "Connection failed.");
      setPhase("lobby");
      emit("error", { message: err.message });
    }
  };

  const handleLeave = async () => {
    if (roomRef.current) {
      await roomRef.current.disconnect();
      roomRef.current = null;
    }
    if (onClose) onClose();
  };

  const toggleMic = async () => {
    const next = !micEnabled;
    setMicEnabled(next);
    if (roomRef.current) {
      await roomRef.current.localParticipant.setMicrophoneEnabled(next);
    }
  };

  const toggleCam = async () => {
    const next = !camEnabled;
    setCamEnabled(next);
    if (roomRef.current) {
      await roomRef.current.localParticipant.setCameraEnabled(next);
    }
  };

  const formatTimer = (total) => {
    const m = String(Math.floor(total / 60)).padStart(2, "0");
    const s = String(total % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const shellClass = [
    "huddle-shell",
    mode === "inline"
      ? "huddle-shell--inline"
      : phase === "active"
        ? "huddle-shell--stage"
        : "huddle-shell--modal",
  ].join(" ");

  const headerTitle =
    phase === "schedule"
      ? "Schedule Interview"
      : meetingInfo?.title || `Room ${meetingCode}`;

  const headerSubtitle =
    phase === "schedule"
      ? scheduledMeeting
        ? "Interview scheduled"
        : "Create a new interview room"
      : phase === "active"
        ? `${formatTimer(elapsedSec)} · ${participants.length} in room`
        : "Ready to join";

  const content = (
    <div className={shellClass}>
      <div className="huddle-header">
        <div>
          <h2 className="huddle-title">{headerTitle}</h2>
          <span className="huddle-meta">{headerSubtitle}</span>
        </div>
        {mode === "modal" && (
          <button type="button" className="huddle-close" onClick={handleLeave} aria-label="Close">
            ✕
          </button>
        )}
      </div>

      {phase === "schedule" ? (
        <div className="huddle-schedule">
          {scheduledMeeting ? (
            <div className="huddle-success-box">
              <div>
                <p className="huddle-title" style={{ marginBottom: 4 }}>
                  {scheduledMeeting.title}
                </p>
                <span className="huddle-meta">
                  {new Date(scheduledMeeting.scheduled_start).toLocaleString()}
                </span>
              </div>

              <div>
                <span className="huddle-field-label">Meeting code</span>
                <span className="huddle-code-pill">{scheduledMeeting.meeting_code}</span>
              </div>

              <div className="huddle-schedule-actions">
                <button
                  type="button"
                  className="huddle-btn"
                  onClick={() => {
                    setScheduledMeeting(null);
                    setError("");
                  }}
                >
                  Schedule another
                </button>
                <button
                  type="button"
                  className="huddle-btn huddle-btn--primary"
                  style={{ width: "auto" }}
                  onClick={() => {
                    setMeetingCode(scheduledMeeting.meeting_code);
                    setMeetingInfo(scheduledMeeting);
                    setPhase("lobby");
                  }}
                >
                  Enter interview room
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleScheduleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="huddle-schedule-grid">
                <div>
                  <label className="huddle-field-label">Interview title</label>
                  <input
                    className="huddle-input"
                    required
                    value={schedTitle}
                    onChange={(e) => setSchedTitle(e.target.value)}
                    placeholder="e.g. Senior Frontend Interview"
                  />
                </div>
                <div>
                  <label className="huddle-field-label">Date &amp; time</label>
                  <input
                    type="datetime-local"
                    className="huddle-input"
                    required
                    value={schedDatetime}
                    onChange={(e) => setSchedDatetime(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="huddle-field-label">Candidate / participant emails (comma-separated)</label>
                <input
                  className="huddle-input"
                  value={schedParticipants}
                  onChange={(e) => setSchedParticipants(e.target.value)}
                  placeholder="candidate@example.com, interviewer@company.com"
                />
              </div>

              <div>
                <label className="huddle-field-label">Notes (optional)</label>
                <textarea
                  className="huddle-textarea"
                  value={schedDescription}
                  onChange={(e) => setSchedDescription(e.target.value)}
                  placeholder="Role details, agenda, or interview panel notes..."
                />
              </div>

              {error && <div className="huddle-error">{error}</div>}

              <div className="huddle-schedule-actions">
                {mode === "modal" && (
                  <button type="button" className="huddle-btn" onClick={handleLeave}>
                    Cancel
                  </button>
                )}
                <button
                  type="submit"
                  className="huddle-btn huddle-btn--primary"
                  style={{ width: "auto" }}
                  disabled={schedSubmitting}
                >
                  {schedSubmitting ? "Scheduling..." : "Schedule interview"}
                </button>
              </div>
            </form>
          )}
        </div>
      ) : phase !== "active" ? (
        <div className="huddle-lobby">
          <div className="huddle-preview">
            {camEnabled ? (
              <video ref={previewVideoRef} autoPlay muted playsInline />
            ) : (
              <span className="huddle-meta">Camera is off</span>
            )}
            <div className="huddle-preview-controls">
              <button
                type="button"
                className={`huddle-btn ${micEnabled ? "huddle-btn--active" : ""}`}
                onClick={() => setMicEnabled((v) => !v)}
              >
                {micEnabled ? "Mic on" : "Mic off"}
              </button>
              <button
                type="button"
                className={`huddle-btn ${camEnabled ? "huddle-btn--active" : ""}`}
                onClick={() => setCamEnabled((v) => !v)}
              >
                {camEnabled ? "Camera on" : "Camera off"}
              </button>
            </div>
          </div>

          <div className="huddle-controls-col">
            <div>
              <p className="huddle-field-label">Room code</p>
              <div className="huddle-select">{meetingCode}</div>
              {error && (
                <div className="huddle-error" style={{ marginTop: 12 }}>
                  {error}
                </div>
              )}
            </div>

            <button
              type="button"
              className="huddle-btn huddle-btn--primary"
              onClick={handleJoin}
              disabled={phase === "connecting"}
            >
              {phase === "connecting" ? "Connecting..." : "Join room"}
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="huddle-stage">
            {participants.map((p) => (
              <div
                key={p.sid}
                ref={(el) => {
                  if (el) tileMediaRef.current.set(p.sid, el);
                }}
                className={`huddle-tile ${p.isSpeaking ? "huddle-tile--speaking" : ""}`}
              >
                <span className="huddle-tile-name">{p.isLocal ? `${p.name} (You)` : p.name}</span>
              </div>
            ))}
          </div>

          <div className="huddle-dock-wrap">
            <div className="huddle-dock">
              <button
                type="button"
                className={`huddle-btn ${micEnabled ? "huddle-btn--active" : ""}`}
                onClick={toggleMic}
              >
                {micEnabled ? "Mute" : "Unmute"}
              </button>
              <button
                type="button"
                className={`huddle-btn ${camEnabled ? "huddle-btn--active" : ""}`}
                onClick={toggleCam}
              >
                {camEnabled ? "Stop video" : "Start video"}
              </button>
              <button type="button" className="huddle-btn huddle-btn--danger" onClick={handleLeave}>
                Leave
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );

  if (mode === "modal") {
    return <div className="huddle-backdrop">{content}</div>;
  }

  return content;
}
