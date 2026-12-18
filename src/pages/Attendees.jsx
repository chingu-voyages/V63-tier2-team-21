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
      <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-[#86BCDE]/60 bg-white p-6 shadow-xs">
          <h1 className="text-2xl font-bold text-[#0F273F] sm:text-3xl">
            Attendees
          </h1>
          <p className="mt-2 text-base text-[#0F273F]/80">
            No event exists yet. You need to create an event before adding
            attendees.
          </p>
          <Link
            to="/events/new"
            className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-[#065E98] px-4 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#2FA6B0] sm:w-auto"
          >
            Create an event
          </Link>
        </div>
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
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="rounded-xl border border-[#86BCDE]/60 bg-white p-5 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#0F273F] sm:text-3xl">
              Attendees
            </h1>
            <p className="mt-1 text-base text-[#0F273F]/75">
              Checked In: {checkedInCount} / {eventAttendees.length}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/attendees/new")}
            className="w-full cursor-pointer rounded-lg bg-[#065E98] px-4 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#2FA6B0] sm:w-auto"
          >
            Add attendee
          </button>
        </div>
      </div>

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

      {/* Added helpful empty state when active event has 0 attendees */}
      {eventAttendees.length === 0 ? (
        <div className="mt-6 rounded-xl border border-[#86BCDE]/60 bg-white p-6 text-center shadow-xs">
          <h2 className="text-lg font-semibold text-[#0F273F]">
            No attendees registered yet
          </h2>
          <p className="mt-1 text-base text-[#0F273F]/75">
            Add your first guest to start tracking registrations and check-ins.
          </p>
        </div>
      ) : (
        eventAttendees.map((attendee) => (
          <div
            key={attendee.id}
            className={`mt-4 flex flex-col justify-between gap-3 rounded-xl border bg-white p-4 shadow-xs transition-colors hover:bg-[#86BCDE]/15 sm:flex-row sm:items-center ${
              attendee.checkedIn
                ? "border-[#2FA6B0]/70 border-l-4 border-l-[#2FA6B0]"
                : "border-[#86BCDE]/60"
            }`}
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="break-words text-base font-semibold text-[#0F273F]">
                  {attendee.name}
                </h2>
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    attendee.checkedIn
                      ? "bg-[#2FA6B0]/15 text-[#0F273F]"
                      : "bg-[#86BCDE]/20 text-[#0F273F]/75"
                  }`}
                >
                  {attendee.checkedIn ? "Checked in" : "Waiting"}
                </span>
              </div>
              {attendee.registrationId && (
                <p className="mt-0.5 break-all text-sm text-[#0F273F]/65">
                  ID: {attendee.registrationId}
                </p>
              )}
              {attendee.ageRange && (
                <p className="mt-0.5 text-base text-[#0F273F]/80">
                  Age: {attendee.ageRange}
                </p>
              )}
              {attendee.city && (
                <p className="text-base text-[#0F273F]/80">
                  City: {attendee.city}
                </p>
              )}
              {attendee.checkedIn && (
                <p className="mt-1 text-base font-medium text-[#065E98]">
                  Checked In • {attendee.checkedInAt}
                </p>
              )}
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              {!attendee.checkedIn ? (
                <button
                  type="button"
                  onClick={() => handleCheckIn(attendee.id)}
                  className="cursor-pointer rounded-lg bg-[#065E98] px-3 py-1.5 text-base font-medium text-white transition-colors hover:bg-[#2FA6B0]"
                >
                  Check in
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleUndoCheckIn(attendee.id)}
                  className="cursor-pointer rounded-lg border border-[#86BCDE] bg-white px-3 py-1.5 text-base font-medium text-[#0F273F] transition-colors hover:bg-[#86BCDE]/15"
                >
                  Undo
                </button>
              )}

              <button
                type="button"
                onClick={() => setEditingAttendee(attendee)}
                className="cursor-pointer rounded-lg border border-[#86BCDE] bg-white px-3 py-1.5 text-base font-medium text-[#0F273F] transition-colors hover:bg-[#86BCDE]/15"
              >
                Edit
              </button>

              <button
                type="button"
                onClick={() => handleRemove(attendee)}
                className="cursor-pointer rounded-lg bg-red-600 px-3 py-1.5 text-base font-medium text-white transition-colors hover:bg-red-700"
              >
                Remove
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Attendees;
