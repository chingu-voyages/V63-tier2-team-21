import { useState } from "react";

// Form used both to add a new attendee and to edit an existing one
export default function AttendeeForm({
  activeEvent,
  initialAttendee = null,
  onSubmitAttendee,
  onAddAttendee,
  onCancel,
}) {
  // Start with existing values when editing, or empty when adding
  const [name, setName] = useState(initialAttendee?.name || "");
  const [ageRange, setAgeRange] = useState(initialAttendee?.ageRange || "");
  const [city, setCity] = useState(initialAttendee?.city || "");
  const [errorMsg, setErrorMsg] = useState("");

  const eventLabel = activeEvent?.title || activeEvent?.name || "";
  const isEditing = Boolean(initialAttendee);

  function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg("");

    // Name is required
    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrorMsg("Please enter the attendee's name.");
      return;
    }

    const payload = {
      name: trimmedName,
      ageRange,
      city: city.trim(),
    };

    // Send data back to the parent page (edit handler or add handler)
    if (onSubmitAttendee) {
      onSubmitAttendee(payload);
    } else if (onAddAttendee) {
      onAddAttendee(payload);
    }

    // Clear inputs after adding a new attendee
    if (!isEditing) {
      setName("");
      setAgeRange("");
      setCity("");
    }
  }
  const inputClass =
    "mt-1 min-h-11 w-full rounded-lg border border-[#86BCDE] bg-white px-3 py-2 text-base text-[#0F273F] placeholder:text-[#0F273F]/45 focus:border-[#065E98] focus:ring-2 focus:ring-[#2FA6B0] focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-[#86BCDE]/60 bg-white p-5 shadow-xs sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-semibold text-[#0F273F]">
          {isEditing ? "Edit guest details" : "Guest details"}
        </h2>
        <span className="text-xs text-[#0F273F]/65">* Required fields</span>
      </div>

      {eventLabel && (
        <p className="mt-2 break-words text-base text-[#0F273F]/80">
          Event:{" "}
          <strong className="font-semibold text-[#065E98]">{eventLabel}</strong>
        </p>
      )}

      {errorMsg && (
        <p
          role="alert"
          className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-base text-red-800"
        >
          {errorMsg}
        </p>
      )}

      <div className="mt-4">
        <label
          htmlFor="attendeeName"
          className="block text-base font-medium text-[#0F273F]"
        >
          Name *
        </label>
        <input
          id="attendeeName"
          type="text"
          placeholder="Enter full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass}
        />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="attendeeAgeRange"
            className="block text-base font-medium text-[#0F273F]"
          >
            Age range (optional)
          </label>
          <div className="relative mt-1">
            <select
              id="attendeeAgeRange"
              value={ageRange}
              onChange={(e) => setAgeRange(e.target.value)}
              className="min-h-11 w-full appearance-none rounded-lg border border-[#86BCDE] bg-white py-2 pr-10 pl-3 text-sm text-[#0F273F] focus:border-[#065E98] focus:ring-2 focus:ring-[#2FA6B0] focus:outline-none"
            >
              <option value="">Select age range</option>
              <option value="Under 18">Under 18</option>
              <option value="18-24">18–24</option>
              <option value="25-34">25–34</option>
              <option value="35-44">35–44</option>
              <option value="45-54">45–54</option>
              <option value="55+">55+</option>
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#0F273F]/75"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 8l4 4 4-4"
              />
            </svg>
          </div>
        </div>

        <div>
          <label
            htmlFor="attendeeCity"
            className="block text-base font-medium text-[#0F273F]"
          >
            City (optional)
          </label>
          <input
            id="attendeeCity"
            type="text"
            placeholder="Enter city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="min-h-11 w-full cursor-pointer rounded-lg bg-[#065E98] px-4 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#2FA6B0] sm:w-auto"
        >
          {isEditing ? "Save changes" : "Add attendee"}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="min-h-11 w-full cursor-pointer rounded-lg border border-[#86BCDE] bg-white px-4 py-2.5 text-base font-medium text-[#0F273F] transition-colors hover:bg-[#86BCDE]/15 sm:w-auto"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
