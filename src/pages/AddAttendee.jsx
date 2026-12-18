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
      <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-[#86BCDE]/60 bg-white p-6 shadow-xs">
          <h1 className="text-2xl font-bold text-[#0F273F] sm:text-3xl">
            Add attendee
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
    <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      <Link
        to="/attendees"
        className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-lg bg-[#065E98] px-4 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#2FA6B0] sm:w-auto"
      >
        ← Back to Attendees
      </Link>

      <h1 className="mt-2 text-2xl font-bold text-[#0F273F] sm:text-3xl">
        Add attendee
      </h1>
      <p className="mt-1 text-base text-[#0F273F]/80">
        Register an attendee for the active event.
      </p>

      {lastCreatedId && (
        <p
          role="status"
          className="mt-4 rounded-lg border border-[#2FA6B0] bg-[#2FA6B0]/15 px-3.5 py-2.5 text-base font-medium text-[#0F273F]"
        >
          Attendee added! Registration ID: <strong>{lastCreatedId}</strong>
        </p>
      )}

      <div className="mt-6 grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          {/* Changed prop name from onAddAttendee to onSubmitAttendee
              so AttendeeForm can reuse the same submit prop for both adding and editing */}
          <AttendeeForm
            activeEvent={activeEvent}
            onSubmitAttendee={handleAddAttendee}
            onCancel={() => navigate("/attendees")}
          />
        </div>

        <aside className="min-w-0 space-y-6">
          <div className="rounded-xl border border-[#86BCDE]/60 bg-white p-5 shadow-xs">
            <h2 className="break-words text-lg font-semibold text-[#0F273F]">
              {activeEvent.title || activeEvent.name}
            </h2>
            {activeEvent.date && (
              <p className="mt-2 text-base text-[#0F273F]/80">
                {activeEvent.date}
              </p>
            )}
            {activeEvent.location && (
              <p className="mt-1 break-words text-base text-[#0F273F]/80">
                {activeEvent.location}
              </p>
            )}
            <p className="mt-3 inline-flex items-center rounded-full border border-[#2FA6B0] bg-[#2FA6B0]/15 px-3 py-1 text-xs font-semibold text-[#0F273F]">
              {eventAttendees.length} registered
            </p>
          </div>

          <div className="rounded-xl border border-[#86BCDE]/60 bg-white p-5 shadow-xs">
            <h2 className="text-base font-semibold text-[#0F273F]">
              Registration notes
            </h2>
            <ul className="mt-3 space-y-2 text-base text-[#0F273F]/80">
              <li>Name is required; age range and city are optional.</li>
              <li>A unique ticket ID is assigned when you add the attendee.</li>
              <li>New attendees start as &ldquo;Waiting&rdquo;.</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
