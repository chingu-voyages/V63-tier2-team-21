import GeminiTest from "../components/Geminitest";
import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  getEvents,
  saveEvents,
  deleteEventWithCascade,
} from "../utils/storage";
import { getEvents } from "../utils/storage";
import PromoGenerator from "../components/PromoGenerator";

function Events() {
  const [events, setEvents] = useState(() => getEvents());
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const selectedEventId = searchParams.get("event");
  const selectedEvent = useRef(null);

  // Sends event details and campaign brief to the Gemini Netlify function to generate promotional copy
  async function generatePromoCopy({ event, brief }) {
    const response = await fetch("/.netlify/functions/generate-promo", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ event, brief }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Failed to generate promotional copy.");
    }

    return data.copy;
  }

  const currentEvent =
    events.find((item) => String(item.id) === selectedEventId) ||
    events[0] ||
    null;

  useEffect(() => {
    selectedEvent.current?.scrollIntoView({ block: "center" });
    selectedEvent.current?.focus({ preventScroll: true });
  }, [selectedEventId]);

  const handleRequestDelete = (eventId) => {
    setStatusMessage("");
    setPendingDeleteId(eventId);
  };

  const handleCancelDelete = () => {
    setPendingDeleteId(null);
  };

  const handleConfirmDelete = (eventId) => {
    const result = deleteEventWithCascade(eventId);
    setEvents(result.events);
    setPendingDeleteId(null);
    setStatusMessage("Event and associated records deleted.");
  };

  // const addEvent = () => {
  //   const newEvent = {
  //     id: Date.now(),
  //     name: "Community Meetup",
  //     date: "2026-12-15",
  //   };
  //
  //   const updatedEvents = [...events, newEvent];
  //   setEvents(updatedEvents);
  //   saveEvents(updatedEvents);
  // };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Events</h1>

      {/* [ADDED] Responsive action bar for Add Event */}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => navigate("/events/new")}
          className="rounded bg-blue-600 px-4 py-2 text-white"
        >
          Add Event
        </button>
      </div>

      {/* [ADDED] Status banner when an event is deleted */}
      {statusMessage && (
        <p className="mt-3 rounded bg-green-100 p-2 text-sm text-green-800">
          {statusMessage}
        </p>
      )}
      <GeminiTest />

      {events.map((event) => {
        // [ADDED] Checks whether this event is currently awaiting delete confirmation
        const isConfirmingDelete = String(pendingDeleteId) === String(event.id);

        return (
          <div
            key={event.id}
            ref={String(event.id) === selectedEventId ? selectedEvent : null}
            tabIndex={String(event.id) === selectedEventId ? -1 : undefined}
            className={`mt-3 rounded border p-3 ${
              String(event.id) === selectedEventId
                ? "border-blue-600 bg-blue-50 outline-2 outline-blue-600"
                : ""
            }`}
          >
            {/* [CHANGED] Responsive layout wrapper for event info and Delete Event button */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="font-semibold">{event.name}</h2>
                <p>{event.date}</p>
              </div>

              {/* [ADDED] Triggers confirmation before deleting a saved event */}
              <button
                type="button"
                onClick={() => handleRequestDelete(event.id)}
                className="w-full rounded border border-red-600 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 sm:w-auto"
              >
                Delete Event
              </button>
            </div>

            {/* [ADDED] Confirmation prompt with Confirm Delete and Cancel actions */}
            {isConfirmingDelete && (
              <div className="mt-3 rounded border border-red-300 bg-red-50 p-3">
                <p className="text-sm font-medium text-red-900">
                  Are you sure you want to permanently delete &ldquo;
                  {event.name}
                  &rdquo;? This will also remove its associated attendee and
                  check-in records.
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {/* [ADDED] Permanently removes the event and linked records */}
                  <button
                    type="button"
                    onClick={() => handleConfirmDelete(event.id)}
                    className="rounded bg-red-600 px-3 py-1.5 text-sm text-white hover:bg-red-700"
                  >
                    Confirm Delete
                  </button>
                  {/* [ADDED] Closes confirmation without changing any data */}
                  <button
                    type="button"
                    onClick={handleCancelDelete}
                    className="rounded border border-gray-400 bg-white px-3 py-1.5 text-sm text-gray-800 hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}
      <button
        type="button"
        onClick={() => navigate("/events/new")}
        className="mt-4 rounded bg-blue-600 px-4 py-2 text-white"
      >
        Add Event
      </button>
      <GeminiTest />

      {events.map((event) => (
        <div
          key={event.id}
          ref={String(event.id) === selectedEventId ? selectedEvent : null}
          tabIndex={String(event.id) === selectedEventId ? -1 : undefined}
          className={`mt-3 rounded border p-3 ${
            String(event.id) === selectedEventId
              ? "border-blue-600 bg-blue-50 outline-2 outline-blue-600"
              : ""
          }`}
        >
          <h2>{event.name}</h2>
          <p>{event.date}</p>
        </div>
      ))}
      <div className="mt-8">
        <PromoGenerator
          event={currentEvent}
          onGenerateCopy={generatePromoCopy}
        />
      </div>
    </div>
  );
}

export default Events;
