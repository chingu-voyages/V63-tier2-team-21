import GeminiTest from "../components/Geminitest";
import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getEvents } from "../utils/storage";
import PromoGenerator from "../components/PromoGenerator";

function Events() {
  const [events] = useState(() => getEvents());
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
