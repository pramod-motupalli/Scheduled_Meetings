import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Video, Plus, Calendar, Zap, Copy, Share2, ExternalLink, Mail, Check } from "lucide-react";
import AdvanceSchedule from "@/components/schedule/AdvanceSchedule";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { microserviceApi, getCurrentUser } from "@/services/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function CreateHuddle({ onAddSession, onCancelSession }) {
  const [openSchedule, setOpenSchedule] = useState(false);
  const [showInstantModal, setShowInstantModal] = useState(false);
  const [showInstantSetupModal, setShowInstantSetupModal] = useState(false);
  const [instantTitle, setInstantTitle] = useState("Instant Huddle");
  const [instantDescription, setInstantDescription] = useState("Quick instant meeting created with one click");
  const [instantMeetingLink, setInstantMeetingLink] = useState("");
  const [instantMeetingId, setInstantMeetingId] = useState("");
  const [copied, setCopied] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [inviting, setInviting] = useState(false);

  const navigate = useNavigate();

  const handleInstantMeeting = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const apiKey = import.meta.env.VITE_X_API_KEY || sessionStorage.getItem("api_key") || localStorage.getItem("api_key") || "";

      const currentUser = getCurrentUser();
      let userEmail = currentUser.email || "host@example.com";
      let userName = currentUser.name || "Host User";

      if (token) {
        try {
          const base64Url = token.split(".")[1];
          const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
          const jsonPayload = decodeURIComponent(
            atob(base64)
              .split("")
              .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
              .join("")
          );
          const decoded = JSON.parse(jsonPayload);
          if (decoded.email) userEmail = decoded.email;
          if (decoded.name) userName = decoded.name;
        } catch (e) {
          console.warn("Could not decode token", e);
        }
      }

      const response = await microserviceApi.post("/api/meeting/schedule/", {
        email: userEmail,
        name: userName,
        title: instantTitle,
        description: instantDescription,
        datetime: new Date().toISOString(),
        participant_emails: [],
      });

      if (response.status === 201) {
        const data = response.data;
        const company = "huddle";
        const letter = "a";
        const keyToUse = apiKey || "";
        const meetingId = data.meeting_id;

        const path = data.meeting_path || `/${company}/${letter}/${keyToUse}/${meetingId}`;
        const fullLink = `${window.location.origin}${path}`;

        setInstantMeetingLink(fullLink);
        setInstantMeetingId(meetingId);
        setShowInstantSetupModal(false);
        setShowInstantModal(true);
        toast.success("Instant meeting created");
      } else {
        toast.error("Failed to create instant meeting");
      }
    } catch (error) {
      console.error("Error creating instant meeting:", error);
      toast.error("Failed to create instant meeting");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(instantMeetingLink);
      setCopied(true);
      toast.success("Meeting link copied");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error(err);
      toast.error("Failed to copy link");
    }
  };

  const handleSendInvite = async (e) => {
    e.preventDefault();
    const rawInput = inviteEmail.trim();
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
      setInviting(true);
      const invitePromises = emails.map((singleEmail) =>
        microserviceApi.post("/api/meeting/invite/", {
          meeting_id: instantMeetingId,
          email: singleEmail,
        })
      );

      await Promise.all(invitePromises);
      toast.success(`Invited ${emails.length} participant(s)`);
      setInviteEmail("");
    } catch (err) {
      console.error(err);
      toast.error("Error sending invitation(s)");
    } finally {
      setInviting(false);
    }
  };

  const handleJoinInstant = () => {
    try {
      const url = new URL(instantMeetingLink);
      navigate(url.pathname);
    } catch {
      navigate(`/lobby/${instantMeetingId}`);
    }
  };

  return (
    <>
      <div className="bg-[#162B66] rounded-2xl p-5 text-white border border-white/10 shadow-[0_8px_24px_rgba(22,43,102,0.14)]">
        <div className="flex items-center gap-2.5 mb-2">
          <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
            <Video className="w-4 h-4 text-blue-200" />
          </div>
          <h2 className="font-semibold text-base tracking-tight">Create a Huddle</h2>
        </div>

        <p className="text-blue-100/80 text-xs leading-relaxed mb-4">
          Start an instant room or schedule a session with your team.
        </p>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="w-full bg-white text-slate-900 border-white hover:bg-slate-50 rounded-xl font-medium text-sm flex items-center justify-center gap-2 h-10 transition-colors cursor-pointer shadow-xs"
            >
              <Plus className="w-4 h-4" />
              New Huddle
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="center"
            sideOffset={8}
            className="w-[var(--radix-dropdown-menu-trigger-width)] rounded-2xl border border-slate-200 bg-white shadow-xl p-2 z-50"
          >
            <div className="px-3 py-2 border-b border-slate-100 mb-1.5">
              <p className="font-semibold text-slate-900 text-xs">
                Start a meeting
              </p>
              <p className="text-[11px] text-slate-500">
                Choose how you want to meet
              </p>
            </div>

            <DropdownMenuItem
              onClick={() => {
                setInstantTitle("Instant Huddle");
                setInstantDescription("Quick instant meeting created with one click");
                setShowInstantSetupModal(true);
              }}
              className="rounded-xl p-3 cursor-pointer hover:bg-slate-50 transition-colors flex items-center gap-3 mb-1 outline-none"
            >
              <div className="p-2 bg-indigo-50 rounded-lg text-[#162B66]">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <p className="font-medium text-sm text-slate-900">
                  Instant Meeting
                </p>
                <p className="text-xs text-slate-500">
                  Start right now with a shareable link
                </p>
              </div>
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={() => setOpenSchedule(true)}
              className="rounded-xl p-3 cursor-pointer hover:bg-slate-50 transition-colors flex items-center gap-3 outline-none"
            >
              <div className="p-2 bg-indigo-50 rounded-lg text-[#162B66]">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <p className="font-medium text-sm text-slate-900">
                  Scheduled Meeting
                </p>
                <p className="text-xs text-slate-500">
                  Pick a date, time, and invite attendees
                </p>
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <AdvanceSchedule
        open={openSchedule}
        setOpen={setOpenSchedule}
        onAddSession={onAddSession}
        onCancelSession={onCancelSession}
      />

      {/* Setup Instant Meeting Details Modal */}
      <Dialog open={showInstantSetupModal} onOpenChange={setShowInstantSetupModal}>
        <DialogContent className="w-[460px] max-w-[92vw] p-6 bg-white border border-slate-200 rounded-2xl shadow-xl text-slate-800">
          <div className="flex flex-col space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="p-2 bg-indigo-50 rounded-xl text-[#162B66]">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Instant Meeting Details
                </h2>
                <p className="text-xs text-slate-500">
                  Set a title and optional description for your room.
                </p>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleInstantMeeting();
              }}
              className="space-y-4"
            >
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-700 block">
                  Meeting title
                </label>
                <input
                  type="text"
                  required
                  value={instantTitle}
                  onChange={(e) => setInstantTitle(e.target.value)}
                  className="w-full px-3.5 h-10 border border-slate-200 focus:border-[#162B66] focus:ring-3 focus:ring-[#162B66]/10 rounded-xl text-sm outline-none transition-all bg-white"
                  placeholder="e.g. Quick Standup"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-700 block">
                  Description
                </label>
                <textarea
                  value={instantDescription}
                  onChange={(e) => setInstantDescription(e.target.value)}
                  rows={3}
                  className="w-full p-3.5 border border-slate-200 focus:border-[#162B66] focus:ring-3 focus:ring-[#162B66]/10 rounded-xl text-sm outline-none transition-all bg-white resize-none"
                  placeholder="Optional meeting notes..."
                />
              </div>

              <div className="flex gap-2.5 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 h-10 rounded-xl font-medium border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer text-sm"
                  onClick={() => setShowInstantSetupModal(false)}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-[#162B66] hover:bg-[#1E3A8A] text-white h-10 rounded-xl font-medium cursor-pointer text-sm disabled:opacity-50"
                >
                  {loading ? "Creating..." : "Create Meeting"}
                </Button>
              </div>
            </form>
          </div>
        </DialogContent>
      </Dialog>

      {/* Instant Meeting Link Modal */}
      <Dialog open={showInstantModal} onOpenChange={setShowInstantModal}>
        <DialogContent className="w-[460px] max-w-[92vw] p-6 bg-white border border-slate-200 rounded-2xl shadow-xl text-slate-800">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-[#162B66] border border-indigo-100">
              <Video className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h2 className="text-lg font-semibold text-slate-900">
                Your meeting is ready
              </h2>
              <p className="text-xs text-slate-500 max-w-sm">
                Share this link with participants or invite them directly by email.
              </p>
            </div>

            <div className="w-full flex items-center gap-2 p-2 bg-[#F7F8FA] rounded-xl border border-slate-200/80">
              <input
                type="text"
                readOnly
                value={instantMeetingLink}
                className="flex-1 min-w-0 bg-transparent text-xs font-mono text-slate-600 select-all outline-none pl-1.5"
              />
              <Button
                size="sm"
                variant="outline"
                className="shrink-0 text-xs px-3 h-8 rounded-lg border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium cursor-pointer flex items-center gap-1.5"
                onClick={handleCopy}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-600">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </Button>
            </div>

            <div className="h-px bg-slate-100 w-full" />

            <form onSubmit={handleSendInvite} className="w-full space-y-2">
              <label className="text-xs font-medium text-slate-600 text-left block">
                Invite by email
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="Emails separated by commas..."
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    className="w-full pl-9 pr-3 h-9 border border-slate-200 focus:border-[#162B66] focus:ring-3 focus:ring-[#162B66]/10 rounded-xl text-xs outline-none transition-all bg-white"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={inviting}
                  className="bg-[#162B66] hover:bg-[#1E3A8A] text-white rounded-xl px-4 h-9 text-xs font-medium transition-colors cursor-pointer shrink-0 disabled:opacity-50"
                >
                  {inviting ? "Sending..." : "Invite"}
                </Button>
              </div>
            </form>

            <div className="flex gap-2.5 w-full pt-1">
              <Button
                variant="outline"
                className="flex-1 h-10 rounded-xl font-medium border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer text-sm"
                onClick={() => {
                  if (navigator.share) {
                    navigator
                      .share({
                        title: "Join my Huddle Meeting",
                        text: "Click the link to join my huddle meeting",
                        url: instantMeetingLink,
                      })
                      .catch(console.error);
                  } else {
                    toast("Native sharing unavailable. Copy the link or invite by email.");
                  }
                }}
              >
                <Share2 className="w-4 h-4 mr-1.5" />
                Share
              </Button>

              <Button
                className="flex-1 bg-[#162B66] hover:bg-[#1E3A8A] text-white h-10 rounded-xl font-medium cursor-pointer text-sm"
                onClick={handleJoinInstant}
              >
                <ExternalLink className="w-4 h-4 mr-1.5" />
                Join Meeting
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
