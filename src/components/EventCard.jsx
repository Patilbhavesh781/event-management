import { Link } from "react-router-dom";

const EventCard = ({ event }) => {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-3 flex items-center justify-between">
        <p className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
          {event.type}
        </p>
        <p className="text-xs text-slate-500">{event.date}</p>
      </div>
      <h2 className="mb-2 text-lg font-bold text-slate-900">{event.title}</h2>
      <p className="mb-4 text-sm text-slate-600">{event.location}</p>

      <Link
        to={`/event/${event.id}`}
        className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
      >
        View Details
      </Link>
    </div>
  );
};

export default EventCard;
