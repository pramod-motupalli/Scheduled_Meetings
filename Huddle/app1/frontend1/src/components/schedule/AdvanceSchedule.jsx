import { useState } from "react";
import toast from "react-hot-toast";
import { microserviceApi, getCurrentUser } from "../../services/api";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { format } from "date-fns";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "Su"];

export default function AdvanceSchedule({
    open,
    setOpen,
    onAddSession,
    onCancelSession,
}) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [startDate, setStartDate] = useState(null);
    const [startTime, setStartTime] = useState("09:00");
    const [endTime, setEndTime] = useState("10:00");

    const [meetingLink, setMeetingLink] = useState("");
    const [loading, setLoading] = useState(false);

    // ✅ NEW CHECKBOX STATES
    const [allDay, setAllDay] = useState(false);
    const [neverEnds, setNeverEnds] = useState(true);
    const [endRecurrenceCount, setEndRecurrenceCount] = useState(10);
    const [endRecurrenceUnit, setEndRecurrenceUnit] = useState("Weeks");

    const [selectedDays, setSelectedDays] = useState([0, 1, 2, 3, 4]);

    const [recurrenceType, setRecurrenceType] = useState("Never");

    const [attendeesList, setAttendeesList] = useState([]);
    const [newEmail, setNewEmail] = useState("");
    const [attendeeError, setAttendeeError] = useState("");
    const [errors, setErrors] = useState({});
    // 🔥 STEP 1: Time helpers
    const now = new Date();
    const currentTime = now.toTimeString().slice(0, 5); // HH:MM


    const isTodaySelected = () => {
        if (!startDate) return false;

        const today = new Date();

        const selected = new Date(startDate);

        return (
            today.getFullYear() === selected.getFullYear() &&
            today.getMonth() === selected.getMonth() &&
            today.getDate() === selected.getDate()
        );
    };

    const handleAddAttendee = () => {
        setAttendeeError("");
        const rawInput = newEmail.trim();
        if (!rawInput) return;

        const emails = rawInput
            .split(",")
            .map((e) => e.trim())
            .filter(Boolean);

        if (emails.length === 0) return;

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const invalidEmails = emails.filter((e) => !emailRegex.test(e));
        if (invalidEmails.length > 0) {
            setAttendeeError(`Invalid email(s): ${invalidEmails.join(", ")}`);
            return;
        }

        const newEmailsToAdd = emails.filter(
            (emailStr) =>
                !attendeesList.some(
                    (a) => a.email.toLowerCase() === emailStr.toLowerCase(),
                )
        );

        if (newEmailsToAdd.length === 0) {
            setAttendeeError("All entered email(s) are already added/invited");
            return;
        }

        const addedAttendees = newEmailsToAdd.map((emailStr) => {
            const namePart = emailStr.split("@")[0];
            const capitalizedName =
                namePart.charAt(0).toUpperCase() + namePart.slice(1);
            return { name: capitalizedName, email: emailStr };
        });

        setAttendeesList((prev) => [...prev, ...addedAttendees]);
        setNewEmail("");
    };

    const handleRemoveAttendee = (email) => {
        setAttendeesList((prev) => prev.filter((a) => a.email !== email));
    };

    const toggleDay = (index) => {
        setSelectedDays((prev) =>
            prev.includes(index)
                ? prev.filter((d) => d !== index)
                : [...prev, index],
        );
    };

    const handleScheduleMeeting = async () => {
        const newErrors = {};

        // TITLE
        if (!title.trim()) {
            newErrors.title = "Meeting title is required";
        }

        // DATE CHECK
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const selectedDate = startDate ? new Date(startDate) : null;

        if (!selectedDate) {
            newErrors.startDate = "Start date is required";
        } else {
            selectedDate.setHours(0, 0, 0, 0);

            if (selectedDate < today) {
                newErrors.startDate = "Past dates are not allowed";
            }

            // TIME LOGIC (skip time-of-day checks when All Day is enabled)
            if (!allDay) {
                const currentNow = new Date();
                const currentHhMm = currentNow.toTimeString().slice(0, 5);

                const [startHour, startMin] = startTime.split(":").map(Number);
                const [endHour, endMin] = endTime.split(":").map(Number);
                const [currentHour, currentMin] = currentHhMm.split(":").map(Number);

                const startMinutes = startHour * 60 + startMin;
                const endMinutes = endHour * 60 + endMin;
                const currentMinutes = currentHour * 60 + currentMin;

                const isToday =
                    selectedDate.getTime() === today.getTime();

                if (isToday) {
                    if (startMinutes < currentMinutes) {
                        newErrors.startTime =
                            "Start time cannot be in the past";
                        toast.error("Start time is in the past");
                    }

                    if (endMinutes < currentMinutes) {
                        newErrors.endTime =
                            "End time cannot be in the past";
                    }
                }

                // GLOBAL RULE
                if (startMinutes >= endMinutes) {
                    newErrors.endTime =
                        "End time must be greater than start time";
                }
            }
        }

        // TIME REQUIRED CHECK
        if (!allDay) {
            if (!startTime) {
                newErrors.startTime = "Start time is required";
            }

            if (!endTime) {
                newErrors.endTime = "End time is required";
            }
        }



        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            toast.error("Please fix the highlighted errors before scheduling");
            return;
        }
        if (attendeesList.length === 0) {
            toast.error("Please add at least one participant");
            return;
        }
        setErrors({});

        try {
            setLoading(true);
            const token = localStorage.getItem("token");

            const currentUser = getCurrentUser();
            let userEmail = currentUser.email || "host@example.com";
            let userName = currentUser.name || "Host User";

            // Fetch user details from the access token if available
            if (token) {
                try {
                    const base64Url = token.split('.')[1];
                    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
                    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function (c) {
                        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
                    }).join(''));
                    const decoded = JSON.parse(jsonPayload);
                    if (decoded.email) userEmail = decoded.email;
                    if (decoded.name) userName = decoded.name;
                } catch (e) {
                    console.warn("Could not decode token", e);
                }
            }

            const participant_emails = attendeesList.map((a) => a.email);
            const dateStr = startDate ? format(startDate, "yyyy-MM-dd") : "";
            const effectiveStartTime = allDay ? "00:00" : startTime;
            const effectiveEndTime = allDay ? "23:59" : endTime;
            const datetime = new Date(`${dateStr}T${effectiveStartTime}`).toISOString();
            const endDatetime = new Date(`${dateStr}T${effectiveEndTime}`).toISOString();

            const payload = {
                email: userEmail,
                name: userName,
                title,
                description,
                datetime,
                end_datetime: endDatetime,
                all_day: allDay,
                participant_emails,
            };

            if (recurrenceType !== "Never") {
                payload.recurrence = {
                    type: recurrenceType,
                    days: recurrenceType === "Every Week" ? selectedDays : undefined,
                    never_ends: neverEnds,
                    end_after_count: neverEnds ? null : Number(endRecurrenceCount) || 1,
                    end_after_unit: neverEnds ? null : endRecurrenceUnit,
                };
            }

            let response;
            let data;
            try {
                // X-Api-Key is automatically attached by microserviceApi interceptor

                response = await microserviceApi.post("/api/meeting/schedule/", payload);
                data = response.data;
            } catch (err) {
                console.error("[AdvanceSchedule] API Error:", err);
                toast.error(err.response?.data?.error || "Server returned an unexpected response.");
                return;
            }

            if (response.status === 201) {
                // Use the backend-provided meeting_link or meeting_path, with fallback
                const fullLink = data.meeting_link || (data.meeting_path ? `${window.location.origin}${data.meeting_path}` : `${window.location.origin}/${data.meeting_code}/${data.meeting_id}`);
                setMeetingLink(fullLink);

                toast.success(`Meeting scheduled! Link copied to clipboard.`);
                try {
                    await navigator.clipboard.writeText(fullLink);
                } catch {
                    // Clipboard write may be blocked in non-HTTPS contexts
                }

                if (typeof onAddSession === "function") {
                    try {
                        onAddSession({
                            title,
                            description,
                            startDate,
                            startTime,
                            endTime,
                            participants: attendeesList.length,
                            link: fullLink,
                            meeting_id: data.meeting_id,
                        });
                    } catch (cbErr) {
                        console.warn("[AdvanceSchedule] onAddSession callback error:", cbErr);
                    }
                }

                setOpen(false);
                // Reset form
                setTitle("");
                setDescription("");
                setStartDate(null);
                setStartTime("09:00");
                setEndTime("10:00");
                setAllDay(false);
                setRecurrenceType("Never");
                setNeverEnds(true);
                setEndRecurrenceCount(10);
                setEndRecurrenceUnit("Weeks");
                setSelectedDays([0, 1, 2, 3, 4]);
                setAttendeesList([]);
                setNewEmail("");
                setAttendeeError("");
                setErrors({});
            } else {
                console.error("[AdvanceSchedule] API error response:", data);
                toast.error(
                    data.error || data.detail || "Failed to schedule meeting.",
                );
            }
        } catch (error) {
            console.error("[AdvanceSchedule] Network/fetch error:", error);
            toast.error("Scheduling failed. Network error.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent
                className="
    w-[920px]
    sm:max-w-[92vw]
    max-h-[85vh]
    rounded-[20px]
    border
    border-gray-200
    p-6
    gap-5
    bg-[#f7f7f7]
    opacity-100
    overflow-hidden
    shadow-2xl
    flex
    flex-col
    [&>button]:top-5
    [&>button]:right-5
    [&>button]:w-7
    [&>button]:h-7
    [&>button]:rounded-md
    [&>button]:border
    [&>button]:border-gray-300
    [&>button]:text-gray-700
  "
            >
                {/* HEADER */}

                <div
                    className="
    w-full
    flex
    items-center
    gap-3
    shrink-0
  "
                >
                    <div
                        className="
              bg-blue-100
              p-3
              rounded-2xl
              shrink-0
            "
                    >
                        <Calendar
                            className="
                w-[24px]
                h-[24px]

                text-[#0b2a7a]
              "
                        />
                    </div>

                    <div className="min-w-0">
                        <h1 className="text-[20px] font-bold text-[#0f172a] leading-tight">
                            Schedule Advanced Session
                        </h1>
                        <p className="text-[12px] text-gray-500 mt-0.5">
                            Set up complex recurring meetings
                        </p>
                    </div>
                </div>

                {/* BODY */}

                <div
                    className="
    w-full
    flex-1
    min-h-0
    gap-6
    overflow-y-auto
    overscroll-contain
    flex
    flex-col
    px-1
  "
                >
                    <div
                        className="
              grid

              grid-cols-1
              lg:grid-cols-2

              gap-8
            "
                    >
                        {/* LEFT SECTION */}

                        <div className="space-y-5">
                            {/* TITLE */}

                            <div className="space-y-2 ">
                                <label
                                    className="
                    text-[12px]
                    md:text-sm

                    tracking-[2px]

                    font-semibold

                    text-gray-500

                    uppercase
                    mb-2
                    block
                    
                    
                    
                  "
                                >
                                    Meeting Title
                                </label>

                                <Input
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="e.g. Design Sync"
                                    className="
                    h-12

                    rounded-xl

                    bg-[#eef2f7]

                    border
                    border-gray-200

                    text-base

                    px-4
                    
                    
                    
                  "
                                />
                                {errors.title && (
                                    <p className="text-xs text-red-500 mt-1 font-semibold">
                                        {errors.title}
                                    </p>
                                )}
                            </div>

                            {/* DESCRIPTION */}

                            <div className="space-y-2">
                                <label
                                    className="
                    text-xs
                    md:text-sm

                    tracking-[2px]

                    font-semibold

                    text-gray-500

                    uppercase
                    mb-2
                    block
                  "
                                >
                                    Description
                                </label>

                                <textarea
                                    value={description}
                                    onChange={(e) =>
                                        setDescription(e.target.value)
                                    }
                                    placeholder="Enter meeting description"
                                    className="
                    w-full

                    rounded-xl

                    bg-[#eef2f7]

                    border
                    border-gray-200

                    px-4
                    py-3

                    text-base

                    resize-none

                    h-[120px]
                  "
                                />
                            </div>

                            {/* START DATE */}

                            <div className="space-y-2">
                                <label
                                    className="
      text-xs
      md:text-sm
      tracking-[2px]
      font-semibold
      text-gray-500
      uppercase
      mb-2
      block
    "
                                >
                                    Start Date
                                </label>

                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant={"outline"}
                                            className={cn(
                                                "w-full h-12 rounded-xl bg-[#eef2f7] hover:bg-[#eef2f7] border border-gray-200 text-base px-4 justify-start text-left font-normal hover:text-[#0f172a] text-[#0f172a] cursor-pointer",
                                                !startDate && "text-gray-500"
                                            )}
                                        >
                                            <Calendar className="mr-2 h-4 w-4 text-[#0b2a7a]" />
                                            {startDate ? format(startDate, "PPP") : <span>Pick a date</span>}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                        <CalendarComponent
                                            mode="single"
                                            selected={startDate}
                                            onSelect={setStartDate}
                                            initialFocus
                                            disabled={(date) => {
                                                const today = new Date();
                                                today.setHours(0, 0, 0, 0); // normalize time
                                                return date < today; // disable past dates
                                            }}
                                        />
                                    </PopoverContent>
                                </Popover>
                                {errors.startDate && (
                                    <p className="text-xs text-red-500 mt-1 font-semibold">
                                        {errors.startDate}
                                    </p>
                                )}
                            </div>

                            {/* TIME */}

                            <div
                                className="
                  flex

                  flex-col
                  sm:flex-row

                  gap-4
                "
                            >
                                <div className="flex-1 space-y-2">
                                    <label
                                        className="
                      text-xs
                      md:text-sm

                      tracking-[2px]

                      font-semibold

                      text-gray-500

                      uppercase
                      mb-2
                    block
                    "
                                    >
                                        Start Time
                                    </label>

                                    <Input
                                        type="time"
                                        value={startTime}
                                        onChange={(e) => setStartTime(e.target.value)}
                                        disabled={allDay}
                                        min={isTodaySelected() ? currentTime : undefined}
                                        className="
                      h-12

                      rounded-xl

                      bg-[#eef2f7]

                      border
                      border-gray-200

                      text-base

                      px-4
                    "
                                    />
                                    {errors.startTime && (
                                        <p className="text-xs text-red-500 mt-1 font-semibold">
                                            {errors.startTime}
                                        </p>
                                    )}
                                </div>

                                {!allDay && (
                                    <div className="flex-1 space-y-2">
                                        <label
                                            className="
                        text-xs
                        md:text-sm

                        tracking-[2px]

                        font-semibold

                        text-gray-500

                        uppercase
                        mb-2
                      block
                      "
                                        >
                                            End Time
                                        </label>

                                        <Input
                                            type="time"
                                            value={endTime}
                                            onChange={(e) => setEndTime(e.target.value)}
                                            min={
                                                isTodaySelected()
                                                    ? startTime > currentTime
                                                        ? startTime
                                                        : currentTime
                                                    : undefined
                                            }
                                            className="
                        h-12

                        rounded-xl

                        bg-[#eef2f7]

                        border
                        border-gray-200

                        text-base

                        px-4
                      "
                                        />
                                        {errors.endTime && (
                                            <p className="text-xs text-red-500 mt-1 font-semibold">
                                                {errors.endTime}
                                            </p>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* ALL DAY CHECKBOX */}

                            <label className="flex items-center gap-2 -mt-2 cursor-pointer w-fit select-none">
                                <input
                                    type="checkbox"
                                    checked={allDay}
                                    onChange={() => setAllDay(!allDay)}
                                    className="w-4 h-4 accent-[#162B66] cursor-pointer"
                                />
                                <span className="text-sm text-gray-700">
                                    All Day
                                </span>
                            </label>

                            {/* RECURRENCE */}

                            <div className="space-y-3">
                                <label
                                    className="
                    text-xs
                    md:text-sm

                    tracking-[2px]

                    font-semibold

                    text-gray-500

                    uppercase
                    mb-2
                    block
                  "
                                >
                                    Recurrence
                                </label>

                                <Select
                                    value={recurrenceType}
                                    onValueChange={setRecurrenceType}
                                >
                                    <SelectTrigger className="h-12 w-full rounded-xl bg-[#eef2f7] border border-gray-200 px-4 text-base outline-none text-[#0f172a] focus:ring-2 focus:ring-blue-100">
                                        <SelectValue placeholder="Select Recurrence" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Never">Never</SelectItem>
                                        <SelectItem value="Every Day">Every Day</SelectItem>
                                        <SelectItem value="Every Weekday (Mon-Fri)">Every Weekday (Mon-Fri)</SelectItem>
                                        <SelectItem value="Every Week">Every Week</SelectItem>
                                        <SelectItem value="Every Month">Every Month</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {recurrenceType !== "Never" && (
                                <>
                                    {/* DAYS */}
                                    {recurrenceType === "Every Week" && (
                                    <div className="space-y-3">
                                        <label
                                            className="
                        text-xs
                        md:text-sm

                        tracking-[2px]

                        font-semibold

                        text-gray-500

                        uppercase
                        mb-2
                        block
                      "
                                        >
                                            Repeat On Days
                                        </label>

                                        <div
                                            className="
                        flex
                        gap-2
                        flex-wrap
                      "
                                        >
                                            {WEEKDAYS.map((day, i) => (
                                                <button
                                                    key={i}
                                                    type="button"
                                                    onClick={() => toggleDay(i)}
                                                    className={`
                            w-10
                            h-10

                            rounded-xl

                            text-sm
                            font-semibold

                            transition-all
                            cursor-pointer

                            ${selectedDays.includes(i)
                                                            ? "bg-[#162B66] text-white"
                                                            : "bg-white border border-gray-300 text-gray-500 hover:bg-slate-50"
                                                        }
                          `}
                                                >
                                                    {day}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    )}
                                    {/* END RECURRENCE AFTER */}
                                    <div className="mt-4">
                                        <label
                                            className="
                        block
                        text-xs
                        md:text-sm
                        font-semibold
                        tracking-[2px]
                        uppercase
                        text-gray-500
                        mb-2
                      "
                                        >
                                            End Recurrence After
                                        </label>

                                        <div className="flex items-center gap-3">
                                            {/* Number Box */}
                                            <input
                                                type="number"
                                                min={1}
                                                value={endRecurrenceCount}
                                                disabled={neverEnds}
                                                onChange={(e) => setEndRecurrenceCount(Math.max(1, Number(e.target.value) || 1))}
                                                className="
                          w-[96px]
                          h-[42px]
                          rounded-[12px]
                          border
                          border-[#d9e0ea]
                          bg-[#eef2f6]
                          px-4
                          text-[16px]
                          text-[#0f172a]
                          outline-none
                          disabled:opacity-50
                          disabled:cursor-not-allowed
                        "
                                            />

                                            {/* Dropdown */}
                                            <Select
                                                value={endRecurrenceUnit}
                                                onValueChange={setEndRecurrenceUnit}
                                                disabled={neverEnds}
                                            >
                                                <SelectTrigger className="w-[110px] h-[42px] rounded-[12px] border border-[#d9e0ea] bg-[#eef2f6] px-3 text-[16px] text-[#0f172a] outline-none disabled:opacity-50">
                                                    <SelectValue placeholder="Weeks" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="Weeks">Weeks</SelectItem>
                                                    <SelectItem value="Days">Days</SelectItem>
                                                    <SelectItem value="Months">Months</SelectItem>
                                                </SelectContent>
                                            </Select>

                                            {/* Text */}
                                            <span className="text-[15px] text-[#64748b]">
                                                occurrences
                                            </span>
                                        </div>

                                        {/* Never Checkbox */}
                                        <label className="flex items-center gap-2 mt-3 cursor-pointer w-fit select-none">
                                            <input
                                                type="checkbox"
                                                checked={neverEnds}
                                                onChange={() =>
                                                    setNeverEnds(!neverEnds)
                                                }
                                                className="w-4 h-4 rounded border-[#cbd5e1] accent-[#162B66] cursor-pointer"
                                            />

                                            <span className="text-sm text-[#64748b]">
                                                Never
                                            </span>
                                        </label>
                                    </div>
                                </>
                            )}

                            {meetingLink && (
                                <div
                                    className="
                      mt-6

                      bg-green-50

                      border
                      border-green-200

                      rounded-2xl

                      p-4
                    "
                                >
                                    <p
                                        className="
                        text-sm
                        text-gray-500
                      "
                                    >
                                        Meeting Link
                                    </p>

                                    <a
                                        href={meetingLink}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="
                        text-[#0b2a7a]
                        font-semibold
                        break-all
                      "
                                    >
                                        {meetingLink}
                                    </a>
                                </div>
                            )}
                        </div>

                        {/* RIGHT SECTION */}

                        <div className="space-y-5">
                            {/* INVITE */}
                            <div className="space-y-2">
                                <label className="text-xs md:text-sm tracking-[2px] font-bold text-gray-500 uppercase mb-2 block">
                                    Add People To Invite
                                </label>
                                <div className="flex gap-2">
                                    <div className="flex-1">
                                        <input
                                            type="text"
                                            value={newEmail}
                                            onChange={(e) => setNewEmail(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter") {
                                                    e.preventDefault();
                                                    handleAddAttendee();
                                                }
                                            }}
                                            placeholder="Invite emails (separated by commas)..."
                                            className="w-full h-12 rounded-xl bg-[#eef2f7] border border-gray-200 text-base px-4 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all duration-200 text-[#0f172a]"
                                        />
                                    </div>
                                    <Button
                                        type="button"
                                        onClick={handleAddAttendee}
                                        className="h-12 bg-[#162B66] hover:bg-[#1E3A8A] text-white px-5 rounded-xl font-semibold cursor-pointer transition-all active:scale-95 shadow-sm"
                                    >
                                        Add
                                    </Button>
                                </div>
                                {attendeeError && (
                                    <p className="text-xs text-red-500 mt-1 font-medium">
                                        {attendeeError}
                                    </p>
                                )}
                            </div>

                            {/* ATTENDEE LIST */}
                            {attendeesList.length === 0 ? (
                                <div className="border border-dashed border-gray-200 rounded-2xl p-6 text-center text-xs text-gray-400 bg-white/60">
                                    No participants added yet. Enter an email above and click Add.
                                </div>
                            ) : (
                            <div className="border border-gray-100 rounded-2xl overflow-y-auto max-h-[300px] bg-white divide-y divide-gray-100 shadow-inner">
                                {attendeesList.map((attendee, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors"
                                    >
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={`https://i.pravatar.cc/100?u=${attendee.email}`}
                                                alt=""
                                                className="w-10 h-10 rounded-full border border-gray-200 object-cover"
                                            />
                                            <div>
                                                <h3 className="text-sm font-semibold text-gray-800">
                                                    {attendee.name}
                                                </h3>
                                                <p className="text-gray-400 text-xs">
                                                    {attendee.email}
                                                </p>
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleRemoveAttendee(
                                                    attendee.email,
                                                )
                                            }
                                            className="text-gray-400 hover:text-red-500 p-1.5 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                                            title="Remove attendee"
                                        >
                                            <svg
                                                className="w-4 h-4"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M6 18L18 6M6 6l12 12"
                                                />
                                            </svg>
                                        </button>
                                    </div>
                                ))}
                            </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* FOOTER */}
                <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4 border-t border-gray-200 shrink-0">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                            setOpen(false);
                            onCancelSession?.();
                        }}
                        className="h-11 w-full sm:w-[140px] rounded-xl text-sm font-medium bg-white cursor-pointer"
                    >
                        Cancel
                    </Button>

                    <Button
                        type="button"
                        onClick={handleScheduleMeeting}
                        disabled={loading}
                        className="bg-[#162B66] hover:bg-[#1E3A8A] text-white h-11 w-full sm:w-[180px] rounded-xl text-sm font-medium cursor-pointer"
                    >
                        {loading ? "Scheduling..." : "Schedule Now"}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
