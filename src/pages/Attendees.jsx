import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AttendeeForm from "../components/AttendeeForm";
import {
  getEvents,
  getAttendees,
  saveAttendees,
  updateAttendee,
  removeAttendee,
} from "../utils/storage";

function Attendees() {
  const navigate = useNavigate();

  // Load saved attendees from localStorage
  const [attendees, setAttendees] = useState(() => getAttendees());

  // Holds the attendee being edited (null when not editing)
  const [editingAttendee, setEditingAttendee] = useState(null);

  // Find the active event
  const events = getEvents();
  const activeEvent =
    events.find((ev) => ev.isActive || ev.active) || events[0] || null;

  // Show helpful message if no event exists yet
  if (!activeEvent) {
    return (
      <section className="mx-auto max-w-5xl p-6">
        <h1 className="text-2xl font-bold text-neutral-900">Attendees</h1>
        <p className="mt-2 text-sm text-gray-600">
          No event exists yet. You need to create an event before adding
          attendees.
        </p>
        <Link
          to="/events/new"
          className="mt-4 inline-block rounded bg-neutral-800 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-700"
        >
          Create an Event
        </Link>
      </section>
    );
  }

  const activeEventId = activeEvent.id ?? activeEvent._id;

  // Only show attendees for the current active event
  const eventAttendees = attendees.filter(
    (a) => String(a.eventId) === String(activeEventId)
  );

  // Check in an attendee
  function handleCheckIn(id) {
    const updated = attendees.map((a) =>
      a.id === id && !a.checkedIn
        ? { ...a, checkedIn: true, checkedInAt: new Date().toLocaleString() }
        : a
    );
    setAttendees(updated);
    saveAttendees(updated);
  }

  // Undo check-in
  function handleUndoCheckIn(id) {
    const updated = attendees.map((a) =>
      a.id === id ? { ...a, checkedIn: false, checkedInAt: null } : a
    );
    setAttendees(updated);
    saveAttendees(updated);
  }

  // Save edited attendee details while keeping the same ID and registration ID
  function handleSaveEdit(formData) {
    if (!editingAttendee) return;
    const updated = updateAttendee(editingAttendee.id, activeEventId, formData);
    setAttendees(updated);
    setEditingAttendee(null);
  }

  // Ask for confirmation before removing an attendee
  function handleRemove(attendee) {
    const ok = window.confirm(`Remove ${attendee.name}?`);
    if (!ok) return;

    const updated = removeAttendee(attendee.id, activeEventId);
    setAttendees(updated);
    if (editingAttendee?.id === attendee.id) {
      setEditingAttendee(null);
    }
  }

  const checkedInCount = eventAttendees.filter((a) => a.checkedIn).length;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Attendees</h1>
        <p className="font-semibold">
          Checked In: {checkedInCount} / {eventAttendees.length}
        </p>
      </div>

      <button
        onClick={() => navigate("/attendees/new")}
        className="mt-4 rounded bg-green-600 px-4 py-2 text-white"
      >
        Add Attendee
      </button>

      {/* Form only appears when you click Edit on an attendee */}
      {editingAttendee && (
        <div className="mt-6">
          <AttendeeForm
            key={editingAttendee.id}
            activeEvent={activeEvent}
            initialAttendee={editingAttendee}
            onSubmitAttendee={handleSaveEdit}
            onCancel={() => setEditingAttendee(null)}
          />
        </div>
      )}

      {/* List of attendees for the active event */}
      {eventAttendees.map((attendee) => (
        <div
          key={attendee.id}
          className="mt-3 flex flex-col justify-between gap-2 rounded border p-3 sm:flex-row sm:items-center"
        >
          <div>
            <h2 className="font-semibold">{attendee.name}</h2>
            {attendee.registrationId && (
              <p className="text-xs text-gray-500">
                ID: {attendee.registrationId}
              </p>
            )}
            {attendee.ageRange && (
              <p className="text-sm text-gray-600">Age: {attendee.ageRange}</p>
            )}
            {attendee.city && (
              <p className="text-sm text-gray-600">City: {attendee.city}</p>
            )}
            {attendee.checkedIn && (
              <p className="text-sm text-green-700">
                Checked In • {attendee.checkedInAt}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {!attendee.checkedIn ? (
              <button
                onClick={() => handleCheckIn(attendee.id)}
                className="rounded bg-blue-600 px-3 py-1 text-sm text-white"
              >
                Check In
              </button>
            ) : (
              <button
                onClick={() => handleUndoCheckIn(attendee.id)}
                className="rounded border px-3 py-1 text-sm"
              >
                Undo
              </button>
            )}

            <button
              onClick={() => setEditingAttendee(attendee)}
              className="rounded border px-3 py-1 text-sm"
            >
              Edit
            </button>

            <button
              onClick={() => handleRemove(attendee)}
              className="rounded bg-red-600 px-3 py-1 text-sm text-white"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Attendees;
