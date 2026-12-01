import React, { useEffect, useRef, useState } from "react";
import { Room, RoomEvent, Track } from "livekit-client";

export default function HuddleWidget({
  publicKey,
  sessionToken,
  apiBaseUrl = "",
  meetingCode,
  mode = "modal",
  onEvent,
  onClose,
}) {
  const [phase, setPhase] = useState("lobby"); // lobby | connecting | active
  const [error, setError] = useState("");
  const [micEnabled, setMicEnabled] = useState(true);
  const [camEnabled, setCamEnabled] = useState(true);
  const [meetingInfo, setMeetingInfo] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [elapsedSec, setElapsedSec] = useState(0);

  const previewVideoRef = useRef(null);
  const previewStreamRef = useRef(null);
  const roomRef = useRef(null);
  const tileMediaRef = useRef(new Map());

  const emit = (type, detail = {}) => {
    if (typeof onEvent === "function") {
      onEvent({ type, detail });
    }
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

  const handleJoin = async () => {
    setError("");
    setPhase("connecting");

    try {
      const base = apiBaseUrl.replace(/\/$/, "");
      const res = await fetch(`${base}/api/v1/sdk/meetings/${encodeURIComponent(meetingCode)}/join/`, {
        method: "GET",
        headers: {
          "X-Api-Key": publicKey,
          Authorization: `Bearer ${sessionToken}`,
        },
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

      await room.connect(data.livekit_url, data.livekit_token);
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

  const content = (
    <div className={shellClass}>
      <div className="huddle-header">
        <div>
          <h2 className="huddle-title">{meetingInfo?.title || `Room ${meetingCode}`}</h2>
          <span className="huddle-meta">
            {phase === "active" ? `${formatTimer(elapsedSec)} · ${participants.length} in room` : "Ready to join"}
          </span>
        </div>
        {mode === "modal" && (
          <button type="button" className="huddle-close" onClick={handleLeave} aria-label="Close">
            ✕
          </button>
        )}
      </div>

      {phase !== "active" ? (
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
