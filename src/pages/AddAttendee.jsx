import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AttendeeForm from "../components/AttendeeForm";
import { getEvents, getAttendees, saveAttendees } from "../utils/storage";

// Generates a unique registration ID like REG-482910
function generateUniqueRegistrationId(existingAttendees) {
  const existingIds = new Set(existingAttendees.map((a) => a.registrationId));
  let regId;

  do {
    const randomSixDigits = Math.floor(100000 + Math.random() * 900000);
    regId = `REG-${randomSixDigits}`;
  } while (existingIds.has(regId));

  return regId;
}

export default function AddAttendee() {
  const navigate = useNavigate();
  const [attendees, setAttendees] = useState(() => getAttendees());
  const [lastCreatedId, setLastCreatedId] = useState("");

  // Find the active event so new attendees are linked to it
  const events = getEvents();
  const activeEvent =
    events.find((ev) => ev.isActive || ev.active) || events[0] || null;

  if (!activeEvent) {
    return (
      <section className="mx-auto max-w-5xl p-6">
        <h1 className="text-2xl font-bold text-neutral-900">Add attendee</h1>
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
  const eventAttendees = attendees.filter(
    (person) => String(person.eventId) === String(activeEventId)
  );

  // Save the new attendee to state and localStorage
  function handleAddAttendee(formData) {
    const registrationId = generateUniqueRegistrationId(attendees);

    const newAttendee = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      registrationId,
      eventId: activeEventId,
      name: formData.name,
      ageRange: formData.ageRange || "",
      city: formData.city || "",
      checkedIn: false,
      checkedInAt: null,
    };

    const updated = [...attendees, newAttendee];
    setAttendees(updated);
    saveAttendees(updated);
    setLastCreatedId(registrationId);
  }

  return (
    <section className="mx-auto max-w-5xl p-6">
      <Link to="/attendees" className="text-sm text-gray-600 hover:underline">
        ← Back to Attendees
      </Link>

      <h1 className="mt-2 text-3xl font-bold text-neutral-900">Add attendee</h1>
      <p className="mt-1 text-sm text-gray-600">
        Register an attendee for the active event.
      </p>

      {lastCreatedId && (
        <p role="status" className="mt-4 text-sm font-medium text-green-700">
          Attendee added! Registration ID: <strong>{lastCreatedId}</strong>
        </p>
      )}

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {/* UPDATED: Changed prop name from onAddAttendee to onSubmitAttendee
              so AttendeeForm can reuse the same submit prop for both adding and editing */}
          <AttendeeForm
            activeEvent={activeEvent}
            onSubmitAttendee={handleAddAttendee}
            onCancel={() => navigate("/attendees")}
          />
        </div>

        <aside className="space-y-6">
          <div className="rounded border border-gray-300 bg-white p-5">
            <h2 className="text-lg font-semibold text-neutral-900">
              {activeEvent.title || activeEvent.name}
            </h2>
            {activeEvent.date && (
              <p className="mt-2 text-sm text-gray-700">{activeEvent.date}</p>
            )}
            {activeEvent.location && (
              <p className="mt-1 text-sm text-gray-700">
                {activeEvent.location}
              </p>
            )}
            <p className="mt-3 text-sm font-semibold text-neutral-900">
              {eventAttendees.length} registered
            </p>
          </div>

          <div className="rounded border border-gray-300 bg-white p-5">
            <h2 className="text-base font-semibold text-neutral-900">
              Registration notes
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-gray-700">
              <li>Name is required; age range and city are optional.</li>
              <li>A unique ticket ID is assigned when you add the attendee.</li>
              <li>New attendees start as &ldquo;Not checked in&rdquo;.</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
