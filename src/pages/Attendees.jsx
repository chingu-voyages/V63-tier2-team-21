import { useState } from "react";
import { getAttendees, saveAttendees } from "../utils/storage";

function Attendees() {
  const [attendees, setAttendees] = useState(() => getAttendees());

  const addAttendee = () => {
    const newAttendee = {
      id: Date.now(),
      name: "John Doe",
      email: "john.doe@example.com",
      checkedIn: false,
      checkedInAt: null,
    };
    const updatedAttendees = [...attendees, newAttendee];
    setAttendees(updatedAttendees);
    saveAttendees(updatedAttendees);
  };

  // 1. Check someone in (prevents duplicate check-ins)
  const handleCheckIn = (id) => {
    const updatedAttendees = attendees.map((attendee) => {
      if (attendee.id === id && !attendee.checkedIn) {
        return {
          ...attendee,
          checkedIn: true,
          checkedInAt: new Date().toLocaleString(),
        };
      }
      return attendee;
    });

    setAttendees(updatedAttendees);
    saveAttendees(updatedAttendees);
  };

  // 2. Undo check-in (resets status and clears timestamp)
  const handleUndoCheckIn = (id) => {
    const updatedAttendees = attendees.map((attendee) => {
      if (attendee.id === id) {
        return {
          ...attendee,
          checkedIn: false,
          checkedInAt: null,
        };
      }
      return attendee;
    });

    setAttendees(updatedAttendees);
    saveAttendees(updatedAttendees);
  };

  // 3. Live count of checked-in attendees
  const checkedInCount = attendees.filter((a) => a.checkedIn).length;
  return (
    <div className="p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Attendees</h1>
        <p className="text-lg font-semibold">
          Checked In: {checkedInCount} / {attendees.length}
        </p>
      </div>

      <button
        onClick={addAttendee}
        className="mt-4 rounded bg-green-600 px-4 py-2 text-white"
      >
        Add Attendee
      </button>

      {attendees.map((attendee) => (
        <div
          key={attendee.id}
          className="mt-3 flex items-center justify-between rounded border p-3"
        >
          <div>
            <h2 className="font-semibold">{attendee.name}</h2>
            <p className="text-sm text-gray-600">{attendee.email}</p>

            {attendee.checkedIn && (
              <p className="mt-1 text-sm font-medium text-green-700">
                Checked In • {attendee.checkedInAt}
              </p>
            )}
          </div>

          <div className="flex gap-2">
            {!attendee.checkedIn ? (
              <button
                onClick={() => handleCheckIn(attendee.id)}
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700"
              >
                Check In
              </button>
            ) : (
              <button
                onClick={() => handleUndoCheckIn(attendee.id)}
                className="rounded border border-gray-400 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100"
              >
                Undo
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Attendees;
