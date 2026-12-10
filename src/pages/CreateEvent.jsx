import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getEvents, saveEvents } from "../utils/storage";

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

  // Error messages and success message
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  function clearError(field) {
    setErrors((prev) => ({ ...prev, [field]: "" }));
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
    };

    saveEvents([...savedEvents, newEvent]);
    setMessage("Event created and saved!");

    // Reset form
    setName("");
    setDescription("");
    setDate("");
    setStartTime("");
    setEndTime("");
    setVenue("");
    setExpectedAttendance("");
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
    };

    drafts.push(newDraft);
    localStorage.setItem("event_drafts", JSON.stringify(drafts));
    setMessage("Draft saved!");
  }
  return (
    <div className="w-full max-w-3xl my-6 ml-6 sm:ml-16 lg:ml-24 pr-4 sm:pr-6">
      <Link to="/events" className="text-sm underline">
        ← Back to Events
      </Link>

      <h1 className="text-2xl font-bold mt-2">Create event</h1>
      <p className="text-sm text-gray-600 mb-4">
        Add the details guests need to register and attend.
      </p>

      {message && (
        <p className="mb-4 p-2 bg-green-100 text-green-800 rounded text-sm">
          {message}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white p-6 sm:p-8 rounded border space-y-5"
      >
        <div className="flex justify-between items-center">
          <h2 className="font-semibold">Event details</h2>
          <span className="text-xs text-gray-500">* Required fields</span>
        </div>

        <div>
          <label className="block text-sm font-medium">Event name *</label>
          <input
            type="text"
            placeholder="Enter event name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearError("name");
            }}
            className="w-full border rounded p-2 mt-1"
          />
          {errors.name && (
            <p className="text-red-600 text-xs mt-1">{errors.name}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium">Description</label>
          <textarea
            rows={3}
            placeholder="Describe your event, agenda, and what guests can expect."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border rounded p-2 mt-1"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-sm font-medium">Event date *</label>
            <input
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                clearError("date");
                clearError("endTime");
              }}
              className="w-full border rounded p-2 mt-1"
            />
            {errors.date && (
              <p className="text-red-600 text-xs mt-1">{errors.date}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium">Start time *</label>
            <input
              type="time"
              value={startTime}
              onChange={(e) => {
                setStartTime(e.target.value);
                clearError("startTime");
                clearError("endTime");
              }}
              className="w-full border rounded p-2 mt-1"
            />
            {errors.startTime && (
              <p className="text-red-600 text-xs mt-1">{errors.startTime}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium">End time *</label>
            <input
              type="time"
              value={endTime}
              onChange={(e) => {
                setEndTime(e.target.value);
                clearError("endTime");
              }}
              className="w-full border rounded p-2 mt-1"
            />
            {errors.endTime && (
              <p className="text-red-600 text-xs mt-1">{errors.endTime}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium">Venue *</label>
            <input
              type="text"
              placeholder="Enter venue name or address"
              value={venue}
              onChange={(e) => {
                setVenue(e.target.value);
                clearError("venue");
              }}
              className="w-full border rounded p-2 mt-1"
            />
            {errors.venue && (
              <p className="text-red-600 text-xs mt-1">{errors.venue}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium">
              Expected Attendance
            </label>
            <input
              type="number"
              placeholder="e.g. 150"
              value={expectedAttendance}
              onChange={(e) => {
                setExpectedAttendance(e.target.value);
                clearError("expectedAttendance");
              }}
              className="w-full border rounded p-2 mt-1"
            />
            {errors.expectedAttendance && (
              <p className="text-red-600 text-xs mt-1">
                {errors.expectedAttendance}
              </p>
            )}
          </div>
        </div>

        <p className="text-xs text-gray-500">
          All times use the venue&apos;s local time zone.
        </p>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            className="bg-black text-white px-4 py-2 rounded text-sm"
          >
            Create event
          </button>
          <button
            type="button"
            onClick={handleSaveDraft}
            className="bg-gray-800 text-white px-4 py-2 rounded text-sm"
          >
            Save draft
          </button>
          <button
            type="button"
            onClick={() => navigate("/events")}
            className="text-sm underline px-2"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
