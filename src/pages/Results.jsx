import { Link } from "react-router-dom";
import { getEvents, getAttendees } from "../utils/storage";
function Results() {
  const events = getEvents();
  const attendees = getAttendees();
  const activeEvent =
    events.find((ev) => ev.isActive || ev.active) || events[0] || null;

  const primaryLink =
    "inline-flex min-h-11 items-center justify-center rounded-lg bg-[#065E98] px-4 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#2FA6B0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#065E98] sm:w-auto";
  const cardClass =
    "rounded-xl border border-[#86BCDE]/60 bg-white p-5 shadow-xs";

  if (!activeEvent) {
    return (
      <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        <div className={`${cardClass} p-6 text-center`}>
          <h1 className="text-2xl font-bold text-[#0F273F] sm:text-3xl">
            No event available
          </h1>
          <p className="mt-2 text-base text-[#0F273F]/80">
            Please create an event to view its results.
          </p>
          <Link to="/events/new" className={`${primaryLink} mt-4 w-full`}>
            Create event
          </Link>
        </div>
      </section>
    );
  }

  //get attendees for the active event
  const eventAttendees = attendees.filter(
    (attendee) => String(attendee.eventId) === String(activeEvent.id)
  );
  //calculate the registered attendees
  const totalRegistered = eventAttendees.length;

  //calculate the checked-in attendees
  const totalCheckedIn = eventAttendees.filter(
    (attendee) => attendee.checkedIn === true
  ).length;

  //calculate attendance rate
  const attendanceRate =
    totalRegistered === 0
      ? 0
      : Math.round((totalCheckedIn / totalRegistered) * 100);

  //calculate the estimated revenue
  const estimatedRevenue =
    activeEvent.ticketPrice !== null &&
    activeEvent.ticketPrice !== undefined &&
    activeEvent.ticketPrice !== ""
      ? Number(activeEvent.ticketPrice) * totalCheckedIn
      : null;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-[#0F273F] sm:text-3xl">
        Event Results
      </h1>
      <h2 className="mt-2 break-words text-lg font-semibold text-[#065E98] sm:text-xl">
        {activeEvent.name}
      </h2>
      {/* [S6.5] Helpful note when the active event has no attendees yet */}
      {totalRegistered === 0 && (
        <p className="mt-4 rounded-lg border border-[#86BCDE]/60 bg-[#86BCDE]/10 px-4 py-3 text-base text-[#0F273F]/80">
          No attendees registered yet. Once guests sign up and check in, your
          results will update here.
        </p>
      )}
      {/* [S6.5] Reused cardClass across all 6 stat cards for consistency */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className={cardClass}>
          <h3 className="text-base font-semibold text-[#0F273F]/75">
            Registered Attendees
          </h3>
          <p className="mt-2 text-3xl font-bold tabular-nums text-[#0F273F]">
            {totalRegistered}
          </p>
        </div>

        <div className={cardClass}>
          <h3 className="text-base font-semibold text-[#0F273F]/75">
            Checked-in Attendees
          </h3>
          <p className="mt-2 text-3xl font-bold tabular-nums text-[#0F273F]">
            {totalCheckedIn}
          </p>
        </div>

        <div className={cardClass}>
          <h3 className="text-base font-semibold text-[#0F273F]/75">
            Attendance Rate
          </h3>
          <p className="mt-2 text-3xl font-bold tabular-nums text-[#0F273F]">
            {attendanceRate}%
          </p>
        </div>

        <div className={cardClass}>
          <h3 className="text-base font-semibold text-[#0F273F]/75">
            Expected Attendance
          </h3>
          {/* [S6.5] Fallback to "N/A" if expectedAttendance is empty */}
          <p className="mt-2 text-3xl font-bold tabular-nums text-[#0F273F]">
            {activeEvent.expectedAttendance !== null &&
            activeEvent.expectedAttendance !== undefined &&
            activeEvent.expectedAttendance !== ""
              ? activeEvent.expectedAttendance
              : "N/A"}
          </p>
        </div>

        <div className={cardClass}>
          <h3 className="text-base font-semibold text-[#0F273F]/75">
            Actual Attendance
          </h3>
          <p className="mt-2 text-3xl font-bold tabular-nums text-[#0F273F]">
            {totalCheckedIn}
          </p>
        </div>

        <div className={cardClass}>
          <h3 className="text-base font-semibold text-[#0F273F]/75">
            Estimated Revenue
          </h3>
          <p className="mt-2 text-3xl font-bold tabular-nums text-[#0F273F]">
            {estimatedRevenue !== null
              ? `$${estimatedRevenue.toFixed(2)}`
              : "N/A"}
          </p>
          <p className="mt-1 text-sm text-[#0F273F]/65">
            Estimate only, not actual sales.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Results;
