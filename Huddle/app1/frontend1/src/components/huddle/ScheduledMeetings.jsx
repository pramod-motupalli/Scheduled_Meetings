import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";
import toast from "react-hot-toast";
import { Copy, Calendar, Users, RefreshCw, Trash2 } from "lucide-react";
import { microserviceApi, getCurrentUser, getSdkConfig } from "../../services/api";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";

export default function ScheduledMeetings({ refreshTrigger }) {
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedMeeting, setSelectedMeeting] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const navigate = useNavigate();

  const fetchMeetings = async () => {
    try {
      setLoading(true);
      const email = getCurrentUser().email;
      const params = {};
      if (email) {
        params["email"] = email;
      }
      const response = await microserviceApi.get("/api/meetings/", {
        params,
      });
      const sortedMeetings = [...response.data].sort(
        (a, b) => new Date(a.datetime) - new Date(b.datetime)
      );
      const filteredMeetings = sortedMeetings.filter(
        (m) =>
          m.title !== "Instant Huddle" &&
          m.db_status === "scheduled" &&
          !m.is_ongoing &&
          !m.is_completed
      );
      setMeetings(filteredMeetings);
    } catch (err) {
      console.error(err);
      setError("Failed to load scheduled meetings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const email = getCurrentUser().email;
        const params = {};
        if (email) {
          params["email"] = email;
        }
        const response = await microserviceApi.get("/api/meetings/", { params });
        const sortedMeetings = [...response.data].sort(
          (a, b) => new Date(a.datetime) - new Date(b.datetime)
        );
        const filteredMeetings = sortedMeetings.filter(
          (m) =>
            m.title !== "Instant Huddle" &&
            m.db_status === "scheduled" &&
            !m.is_ongoing &&
            !m.is_completed
        );
        if (active) setMeetings(filteredMeetings);
      } catch (err) {
        console.error(err);
        if (active) setError("Failed to load scheduled meetings.");
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [refreshTrigger]);

  const handleRowClick = (meeting) => {
    setSelectedMeeting(meeting);
    setIsDialogOpen(true);
  };

  const buildFullLink = (linkText) => {
    if (!linkText) return "";
    return `${window.location.origin}${linkText}`;
  };

  const handleCopyLink = async (linkText) => {
    if (!linkText) return;
    try {
      const fullLink = buildFullLink(linkText);
      await navigator.clipboard.writeText(fullLink);
      toast.success("Link copied", { duration: 2000 });
    } catch {
      toast.error("Failed to copy link");
    }
  };

  const handleOpenMeeting = (meeting) => {
    if (!meeting) return;
    const path = meeting.link || `/${meeting.meeting_code}/${meeting.id}`;
    const sdk = getSdkConfig();
    const token = localStorage.getItem("token");
    const isAuthenticated =
      (sdk.enabled && Boolean(sdk.sessionToken)) ||
      (token && token !== "null" && token !== "undefined");

    if (isAuthenticated) {
      navigate(path);
    } else {
      sessionStorage.setItem("pending_meeting", path);
      navigate("/login");
    }
  };

  const handleDeleteMeeting = async (meetingId) => {
    if (!window.confirm("Delete this scheduled meeting?")) {
      return;
    }
    try {
      const response = await microserviceApi.delete("/api/meetings/", {
        params: { meeting_id: meetingId },
        data: { meeting_id: meetingId },
      });
      if (response.status === 200) {
        toast.success("Meeting deleted");
        setIsDialogOpen(false);
        fetchMeetings();
      } else {
        toast.error("Failed to delete meeting");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.error || "Error deleting meeting");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-10 text-slate-500 text-sm">
        <RefreshCw className="animate-spin mr-2 size-4 text-[#162B66]" />
        <span>Loading scheduled meetings...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-center text-sm text-red-600 border border-red-200/70 rounded-xl bg-red-50/80">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {meetings.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 px-4 rounded-2xl border border-dashed border-slate-200 bg-[#F7F8FA]/50 text-center">
          <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-slate-400 mb-3 shadow-xs">
            <Calendar className="w-5 h-5" />
          </div>
          <p className="text-sm font-medium text-slate-700">No scheduled meetings</p>
          <p className="text-xs text-slate-400 mt-1">
            Use New Huddle to schedule an upcoming session.
          </p>
        </div>
      ) : (
        <div className="grid gap-3 max-h-[520px] overflow-y-auto pr-1 no-scrollbar">
          {meetings.map((meeting) => (
            <div
              key={meeting.id}
              onClick={() => handleRowClick(meeting)}
              className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-5 rounded-xl border border-slate-200/80 hover:border-slate-300 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors cursor-pointer text-left gap-4"
            >
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-indigo-50/80 text-[#162B66] rounded-xl group-hover:bg-[#162B66] group-hover:text-white transition-colors shrink-0">
                    <Calendar className="size-4" />
                  </div>
                  <div className="space-y-0.5 min-w-0">
                    <h3 className="text-sm font-semibold text-slate-900 truncate">
                      {meeting.title}
                    </h3>
                    {meeting.description ? (
                      <p className="text-xs text-slate-500 leading-relaxed truncate max-w-sm sm:max-w-md">
                        {meeting.description}
                      </p>
                    ) : (
                      <p className="text-xs text-slate-400">
                        No description
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#162B66] font-medium pl-11 tabular-nums">
                  <span>{dayjs(meeting.datetime).format("MMMM D, YYYY · h:mm A")}</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 self-start sm:self-auto shrink-0">
                <div className="flex items-center gap-1.5 bg-slate-100 text-slate-700 px-3 py-1 rounded-lg text-xs font-medium tabular-nums">
                  <Users className="size-3.5 text-slate-500 shrink-0" />
                  <span>{meeting.participants?.length || 0}</span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteMeeting(meeting.id);
                  }}
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                  title="Delete scheduled meeting"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Meeting Details Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-[480px] p-6 bg-white border border-slate-200 rounded-2xl shadow-xl max-w-[92vw]">
          {selectedMeeting && (
            <div className="space-y-5 text-left">
              <DialogHeader>
                <DialogTitle className="text-lg font-semibold text-slate-900">
                  {selectedMeeting.title}
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-3.5 text-sm">
                <div className="flex flex-col gap-1 p-3 bg-[#F7F8FA] rounded-xl border border-slate-200/70">
                  <span className="text-xs font-medium text-slate-500">Date &amp; time</span>
                  <span className="text-slate-900 font-medium tabular-nums">
                    {dayjs(selectedMeeting.datetime).format("MMMM D, YYYY · h:mm A")}
                  </span>
                </div>

                <div className="flex flex-col gap-2 p-3 bg-[#F7F8FA] rounded-xl border border-slate-200/70">
                  <span className="text-xs font-medium text-slate-500">Participants</span>
                  {selectedMeeting.participants && selectedMeeting.participants.length > 0 ? (
                    <ul className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
                      {selectedMeeting.participants.map((email, idx) => (
                        <li key={idx} className="text-slate-700 flex items-center gap-2">
                          <span className="size-1.5 bg-[#162B66] rounded-full shrink-0" />
                          <span className="text-xs">{email}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span className="text-slate-400 text-xs">No participants invited.</span>
                  )}

                  <div className="mt-1 flex gap-2">
                    <input
                      type="text"
                      placeholder="Invite emails (separated by commas)..."
                      id="add-invite-email"
                      className="flex-1 border border-slate-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-[#162B66] focus:ring-2 focus:ring-[#162B66]/10 bg-white text-slate-700"
                    />
                    <Button
                      size="sm"
                      onClick={async () => {
                        const emailInput = document.getElementById("add-invite-email");
                        const rawInput = emailInput?.value?.trim();
                        if (!rawInput) return;

                        const emails = rawInput
                          .split(",")
                          .map((item) => item.trim())
                          .filter(Boolean);

                        if (emails.length === 0) return;

                        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                        const invalidEmails = emails.filter((item) => !emailRegex.test(item));
                        if (invalidEmails.length > 0) {
                          toast.error(`Invalid email format: ${invalidEmails.join(", ")}`);
                          return;
                        }

                        try {
                          const invitePromises = emails.map((singleEmail) =>
                            microserviceApi.post("/api/meeting/invite/", {
                              meeting_id: selectedMeeting.id,
                              email: singleEmail,
                            })
                          );

                          await Promise.all(invitePromises);

                          toast.success(`Invited ${emails.length} participant(s)`);
                          if (emailInput) emailInput.value = "";

                          setSelectedMeeting((prev) => ({
                            ...prev,
                            participants: [...(prev.participants || []), ...emails],
                          }));
                          fetchMeetings();
                        } catch (err) {
                          console.error(err);
                          toast.error("Error sending invitations");
                        }
                      }}
                      className="bg-[#162B66] hover:bg-[#1E3A8A] text-white text-xs h-8 rounded-lg shrink-0 px-3 cursor-pointer"
                    >
                      Add
                    </Button>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 p-3 bg-[#F7F8FA] rounded-xl border border-slate-200/70">
                  <span className="text-xs font-medium text-slate-500">Meeting link</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={buildFullLink(selectedMeeting.link)}
                      className="flex-1 min-w-0 bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-mono text-slate-600 select-all outline-none"
                    />
                    <Button
                      size="sm"
                      onClick={() => handleCopyLink(selectedMeeting.link)}
                      className="bg-[#162B66] hover:bg-[#1E3A8A] text-white flex items-center gap-1.5 shrink-0 px-3 cursor-pointer h-8 rounded-lg text-xs"
                    >
                      <Copy className="size-3.5" />
                      Copy
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-slate-100">
                <button
                  onClick={() => handleDeleteMeeting(selectedMeeting.id)}
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                  title="Delete Meeting"
                >
                  <Trash2 size={16} />
                </button>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setIsDialogOpen(false)}
                    className="px-4 h-9 rounded-xl cursor-pointer border-slate-200 hover:bg-slate-50 text-xs font-medium"
                  >
                    Close
                  </Button>
                  <Button
                    onClick={() => {
                      handleOpenMeeting(selectedMeeting);
                      setIsDialogOpen(false);
                    }}
                    className="px-4 h-9 rounded-xl bg-[#162B66] hover:bg-[#1E3A8A] text-white text-xs font-medium cursor-pointer"
                  >
                    Join Room
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
