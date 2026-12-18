import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getEvents, saveEvents, saveEventDrafts } from "../utils/storage";

export default function CreateEvent() {
  const navigate = useNavigate();

  // Form inputs
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [venue, setVenue] = useState("");
  const [expectedAttendance, setExpectedAttendance] = useState("");
  //Tickets and registration links
  const [ticketPrice, setTicketPrice] = useState("");
  const [registrationLink, setRegistrationLink] = useState("");

  // Error messages and success message
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  function clearError(field) {
    setErrors((prev) => ({ ...prev, [field]: "" }));
  }

  function resetFormFields() {
    setName("");
    setDescription("");
    setDate("");
    setStartTime("");
    setEndTime("");
    setVenue("");
    setExpectedAttendance("");
    setTicketPrice("");
    setRegistrationLink("");
    setErrors({});
  }

  function checkForm() {
    const newErrors = {};

    if (!name.trim()) newErrors.name = "Event name is required.";
    if (!date) newErrors.date = "Event date is required.";
    if (!startTime) newErrors.startTime = "Start time is required.";
    if (!endTime) newErrors.endTime = "End time is required.";
    if (!venue.trim()) newErrors.venue = "Venue is required.";

    // Check that end time is not earlier than start time
    if (startTime && endTime && endTime < startTime) {
      newErrors.endTime = "End time cannot be earlier than start time.";
    }

    // Check that attendance is not a negative number
    if (expectedAttendance !== "" && Number(expectedAttendance) < 0) {
      newErrors.expectedAttendance = "Expected attendance cannot be negative.";
    }

    // Validate ticket price (optional, non-negative number)
    if (
      ticketPrice !== "" &&
      (!Number.isFinite(Number(ticketPrice)) || Number(ticketPrice) < 0)
    ) {
      newErrors.ticketPrice =
        "Ticket price must be a valid non-negative number.";
    }

    // Validate registration link (optional HTTP/HTTPS URL)
    if (registrationLink.trim() !== "") {
      try {
        const url = new URL(registrationLink.trim());

        if (!["http:", "https:"].includes(url.protocol)) {
          newErrors.registrationLink =
            "Registration link must use HTTP or HTTPS.";
        }
      } catch {
        newErrors.registrationLink = "Please enter a valid registration URL.";
      }
    }

    return newErrors;
  }
  function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    const foundErrors = checkForm();
    setErrors(foundErrors);

    // Stop saving if there are any errors
    if (Object.keys(foundErrors).length > 0) return;

    // Use getEvents() and saveEvents() instead of raw localStorage calls
    const savedEvents = getEvents();
    const cleanLocation = venue.trim();
    const newEvent = {
      id: Date.now(),
      name: name.trim(),
      description: description.trim(),
      date,
      startTime,
      endTime,
      location: cleanLocation,
      expectedAttendance: Number(expectedAttendance) || 0,
      // New optional fields
      ticketPrice: ticketPrice === "" ? null : Number(ticketPrice),
      registrationLink: registrationLink.trim(),
    };

    saveEvents([...savedEvents, newEvent]);
    setMessage("Event created and saved!");
  }

  function handleSaveDraft() {
    const drafts = JSON.parse(localStorage.getItem("event_drafts") || "[]");
    const newDraft = {
      id: Date.now(),
      name,
      description,
      date,
      startTime,
      endTime,
      venue,
      expectedAttendance,
      ticketPrice: ticketPrice === "" ? null : Number(ticketPrice),
      registrationLink: registrationLink.trim(),
    };

    saveEventDrafts([...drafts, newDraft]);
    setMessage("Draft saved!");
  }
  function handleDiscardDraft() {
    resetFormFields();
    setMessage("Draft discarded.");
  }

  const inputClass =
    "mt-1 min-h-11 w-full rounded-lg border border-[#86BCDE] bg-white px-3 py-2 text-base text-[#0F273F] placeholder:text-[#0F273F]/45 focus:border-[#065E98] focus:ring-2 focus:ring-[#2FA6B0] focus:outline-none";
  const labelClass = "block text-base font-medium text-[#0F273F]";
  const errorClass = "mt-1 text-sm font-medium text-red-600";

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      <Link
        to="/events"
        className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-lg bg-[#065E98] px-4 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#2FA6B0] sm:w-auto"
      >
        ← Back to Events
      </Link>

      <h1 className="mt-2 text-2xl font-bold text-[#0F273F] sm:text-3xl">
        Create event
      </h1>
      <p className="mt-1 mb-5 text-base text-[#0F273F]/80">
        Add the details guests need to register and attend.
      </p>

      {message && (
        <p
          role="status"
          className="mb-4 rounded-lg border border-[#2FA6B0] bg-[#2FA6B0]/15 px-3.5 py-2.5 text-base font-medium text-[#0F273F]"
        >
          {message}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5 rounded-xl border border-[#86BCDE]/60 bg-white p-5 shadow-xs sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-[#0F273F]">
            Event details
          </h2>
          <span className="text-xs text-[#0F273F]/65">* Required fields</span>
        </div>

        <div>
          <label htmlFor="eventName" className={labelClass}>
            Event name *
          </label>
          <input
            id="eventName"
            type="text"
            placeholder="Enter event name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearError("name");
            }}
            className={inputClass}
          />
          {errors.name && <p className={errorClass}>{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="eventDescription" className={labelClass}>
            Description
          </label>
          <textarea
            id="eventDescription"
            rows={3}
            placeholder="Describe your event, agenda, and what guests can expect."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={`${inputClass} min-h-24`}
          />
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
          <div>
            <label htmlFor="eventDate" className={labelClass}>
              Event date *
            </label>
            <input
              id="eventDate"
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                clearError("date");
                clearError("endTime");
              }}
              className={inputClass}
            />
            {errors.date && <p className={errorClass}>{errors.date}</p>}
          </div>

          <div>
            <label htmlFor="eventStartTime" className={labelClass}>
              Start time *
            </label>
            <input
              id="eventStartTime"
              type="time"
              value={startTime}
              onChange={(e) => {
                setStartTime(e.target.value);
                clearError("startTime");
                clearError("endTime");
              }}
              className={inputClass}
            />
            {errors.startTime && (
              <p className={errorClass}>{errors.startTime}</p>
            )}
          </div>

          <div>
            <label htmlFor="eventEndTime" className={labelClass}>
              End time *
            </label>
            <input
              id="eventEndTime"
              type="time"
              value={endTime}
              onChange={(e) => {
                setEndTime(e.target.value);
                clearError("endTime");
              }}
              className={inputClass}
            />
            {errors.endTime && <p className={errorClass}>{errors.endTime}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor="eventVenue" className={labelClass}>
              Venue *
            </label>
            <input
              id="eventVenue"
              type="text"
              placeholder="Enter venue name or address"
              value={venue}
              onChange={(e) => {
                setVenue(e.target.value);
                clearError("venue");
              }}
              className={inputClass}
            />
            {errors.venue && <p className={errorClass}>{errors.venue}</p>}
          </div>

          <div>
            <label htmlFor="expectedAttendance" className={labelClass}>
              Expected Attendance
            </label>
            <input
              id="expectedAttendance"
              type="number"
              placeholder="e.g. 150"
              value={expectedAttendance}
              onChange={(e) => {
                setExpectedAttendance(e.target.value);
                clearError("expectedAttendance");
              }}
              className={inputClass}
            />
            {errors.expectedAttendance && (
              <p className={errorClass}>{errors.expectedAttendance}</p>
            )}
          </div>
        </div>

        <p className="text-sm text-[#0F273F]/65">
          All times use the venue&apos;s local time zone.
        </p>
        {/* Ticket Price and Registration Link */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor="ticketPrice" className={labelClass}>
              Ticket Price (Optional)
            </label>
            <input
              id="ticketPrice"
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g. 25.00"
              value={ticketPrice}
              onChange={(e) => {
                setTicketPrice(e.target.value);
                clearError("ticketPrice");
              }}
              className={inputClass}
            />
            {errors.ticketPrice && (
              <p className={errorClass}>{errors.ticketPrice}</p>
            )}
          </div>

          <div>
            <label htmlFor="registrationLink" className={labelClass}>
              Registration Link (Optional)
            </label>
            <input
              id="registrationLink"
              type="url"
              placeholder="https://example.com/register"
              value={registrationLink}
              onChange={(e) => {
                setRegistrationLink(e.target.value);
                clearError("registrationLink");
              }}
              className={inputClass}
            />
            {errors.registrationLink && (
              <p className={errorClass}>{errors.registrationLink}</p>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
          <button
            type="submit"
            className="min-h-11 w-full cursor-pointer rounded-lg bg-[#065E98] px-4 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#2FA6B0] sm:w-auto"
          >
            Create event
          </button>
          <button
            type="button"
            onClick={handleSaveDraft}
            className="min-h-11 w-full cursor-pointer rounded-lg border border-[#86BCDE] bg-white px-4 py-2.5 text-base font-semibold text-[#0F273F] transition-colors hover:bg-[#86BCDE]/15 sm:w-auto"
          >
            Save draft
          </button>
          <button
            type="button"
            onClick={handleDiscardDraft}
            className="min-h-11 w-full cursor-pointer rounded-lg border border-[#86BCDE] bg-white px-4 py-2.5 text-base font-semibold text-[#0F273F] transition-colors hover:bg-[#86BCDE]/15 sm:w-auto"
          >
            Discard draft
          </button>
          <button
            type="button"
            onClick={() => navigate("/events")}
            className="min-h-11 w-full cursor-pointer px-3 py-2 text-base font-medium text-[#065E98] underline-offset-4 hover:text-[#0F273F] hover:underline sm:w-auto"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
