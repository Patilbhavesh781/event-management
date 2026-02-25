import { useParams, useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventContext";
import BackButton from "../components/BackButton";

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { allEvents, joinEvent, joinedEvents } = useEvents();

  const event = allEvents.find((e) => e.id === Number(id));

  if (!event) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
        <BackButton className="mb-4" />
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-slate-600">
          Event not found.
        </div>
      </div>
    );
  }

  const alreadyJoined = joinedEvents.includes(event.id);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
      <BackButton className="mb-4" />
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
            {event.type}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
            {event.date}
          </span>
        </div>
        <h1 className="mb-3 text-2xl font-bold text-slate-900">{event.title}</h1>
        <p className="mb-5 text-slate-700">{event.description}</p>

        <div className="grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
          <p>
            <span className="font-semibold">Date:</span> {event.date}
          </p>
          <p>
            <span className="font-semibold">Timing:</span> {event.time || "TBA"}
          </p>
          <p>
            <span className="font-semibold">Location:</span> {event.location}
          </p>
          <p>
            <span className="font-semibold">Host:</span> {event.host}
          </p>
        </div>

        <button
          onClick={() => {
            joinEvent(event.id);
            navigate("/confirmation");
          }}
          disabled={alreadyJoined}
          className="mt-6 rounded-lg bg-green-600 px-5 py-2.5 font-medium text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-green-400"
        >
          {alreadyJoined ? "Already Joined" : "Join Event"}
        </button>
      </div>
    </div>
  );
};

export default EventDetails;
