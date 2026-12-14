import {Link} from "react-router-dom";
import { getEvents, getAttendees } from "../utils/storage";
function Results(){
    const events = getEvents();
    const attendees = getAttendees();
    const activeEvent = events.find((ev) => ev.isActive || ev.active) || events[0] || null; 


if (!activeEvent) {
    return (
        <div className="p-6 text-center">
        <h1 className="text-2xl font-bold">No event available</h1>
        <p className="mt-2 text-gray-600">
          Please create an event to view its results.
        </p>
        <Link
          to="/events/new"
          className="mt-4 inline-block rounded bg-blue-600 px-4 py-2 text-white"
        >
          Create Event
        </Link>
      </div>
    );
}
//get attendees for the active event
const eventAttendees = attendees.filter(
    attendee => String(attendee.eventId) === String(activeEvent.id)
);
//calculate the registered attendees
const totalRegistered = eventAttendees.length;

//calculate the checked-in attendees
const totalCheckedIn = eventAttendees.filter((attendee) => attendee.checkedIn === true).length;

//calculate attendance rate
const attendanceRate =
    totalRegistered === 0
      ? 0
      : Math.round((totalCheckedIn / totalRegistered) * 100);

//calculate the estimated revenue
const estimatedRevenue =  activeEvent.ticketPrice !== null &&
    activeEvent.ticketPrice !== undefined &&
    activeEvent.ticketPrice !== ""
      ? Number(activeEvent.ticketPrice) * totalCheckedIn
      : null;

      return (
    <div className="mx-auto max-w-5xl p-6">
      <h1 className="text-2xl font-bold">Event Results</h1>

      <h2 className="mt-4 text-xl font-semibold">
        {activeEvent.name}
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        <div className="rounded border bg-white p-5">
          <h3 className="font-semibold">Registered Attendees</h3>
          <p className="mt-2 text-3xl font-bold">
            {totalRegistered}
          </p>
        </div>

        <div className="rounded border bg-white p-5">
          <h3 className="font-semibold">Checked-in Attendees</h3>
          <p className="mt-2 text-3xl font-bold">
            {totalCheckedIn}
          </p>
        </div>

        <div className="rounded border bg-white p-5">
          <h3 className="font-semibold">Attendance Rate</h3>
          <p className="mt-2 text-3xl font-bold">
            {attendanceRate}%
          </p>
        </div>

        <div className="rounded border bg-white p-5">
          <h3 className="font-semibold">Expected Attendance</h3>
          <p className="mt-2 text-3xl font-bold">
            {activeEvent.expectedAttendance}
          </p>
        </div>

        <div className="rounded border bg-white p-5">
          <h3 className="font-semibold">Actual Attendance</h3>
          <p className="mt-2 text-3xl font-bold">
            {totalCheckedIn}
          </p>
        </div>

        <div className="rounded border bg-white p-5">
          <h3 className="font-semibold">Estimated Revenue</h3>
          <p className="mt-2 text-3xl font-bold">
            {estimatedRevenue !== null
              ? `$${estimatedRevenue.toFixed(2)}`
              : "N/A"}
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Estimate only, not actual sales.
          </p>
        </div>

      </div>
    </div>
  );
}
export default Results;