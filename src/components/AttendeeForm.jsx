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

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded border border-gray-300 bg-white p-6"
    >
      <div className="flex items-baseline justify-between">
        <h2 className="text-xl font-semibold text-neutral-900">
          {isEditing ? "Edit guest details" : "Guest details"}
        </h2>
        <span className="text-xs text-gray-500">* Required fields</span>
      </div>

      {eventLabel && (
        <p className="mt-2 text-sm text-gray-600">
          Event:{" "}
          <strong className="font-medium text-neutral-900">{eventLabel}</strong>
        </p>
      )}

      {errorMsg && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {errorMsg}
        </p>
      )}

      <div className="mt-4">
        <label
          htmlFor="attendeeName"
          className="block text-sm font-medium text-neutral-900"
        >
          Name *
        </label>
        <input
          id="attendeeName"
          type="text"
          placeholder="Enter full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm text-neutral-900 placeholder:text-gray-400"
        />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="attendeeAgeRange"
            className="block text-sm font-medium text-neutral-900"
          >
            Age range (optional)
          </label>
          <select
            id="attendeeAgeRange"
            value={ageRange}
            onChange={(e) => setAgeRange(e.target.value)}
            className="mt-1 w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm text-neutral-900"
          >
            <option value="">Select age range</option>
            <option value="Under 18">Under 18</option>
            <option value="18-24">18–24</option>
            <option value="25-34">25–34</option>
            <option value="35-44">35–44</option>
            <option value="45-54">45–54</option>
            <option value="55+">55+</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="attendeeCity"
            className="block text-sm font-medium text-neutral-900"
          >
            City (optional)
          </label>
          <input
            id="attendeeCity"
            type="text"
            placeholder="Optional"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="mt-1 w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm text-neutral-900 placeholder:text-gray-400"
          />
        </div>
      </div>

      <div className="mt-6 flex items-center gap-4">
        <button
          type="submit"
          className="rounded bg-neutral-800 px-4 py-2 text-sm font-medium text-white"
        >
          {isEditing ? "Save changes" : "Add attendee"}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="text-sm text-gray-600 hover:underline"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
