import {useState} from 'react';
import {getAttendees, saveAttendees} from '../utils/storage';
function Attendees() {
    const [attendees, setAttendees] = useState(() => getAttendees());

const addAttendee = () => {
    const newAttendee = {
        id: Date.now(),
        name: "John Doe",
        email: "john.doe@example.com",
    };
    const updatedAttendees = [...attendees, newAttendee];
    setAttendees(updatedAttendees);
    saveAttendees(updatedAttendees);
};
return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Attendees</h1>

      <button
        onClick={addAttendee}
        className="mt-4 rounded bg-green-600 px-4 py-2 text-white"
      >
        Add Attendee
      </button>

      {attendees.map((attendee) => (
        <div key={attendee.id} className="mt-3 rounded border p-3">
          <h2>{attendee.name}</h2>
          <p>{attendee.email}</p>
        </div>
      ))}
    </div>
  );
}
export default Attendees;