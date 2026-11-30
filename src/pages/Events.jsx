import {useState} from 'react';
import {getEvents, saveEvents} from '../utils/storage';

function Events() {
    const [events, setEvents] = useState(() =>getEvents());
    const addEvent = () => {
      const newEvent = {
      id: Date.now(),
      name: "Community Meetup",
      date: "2026-12-15",
    };
    const updatedEvents = [...events, newEvent];
    setEvents(updatedEvents);
    saveEvents(updatedEvents);
  };
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Events</h1>

      <button
        onClick={addEvent}
        className="mt-4 rounded bg-blue-600 px-4 py-2 text-white"
      >
        Add Event
      </button>

      {events.map((event) => (
        <div key={event.id} className="mt-3 rounded border p-3">
          <h2>{event.name}</h2>
          <p>{event.date}</p>
        </div>
      ))}
    </div>
  );
}

export default Events;