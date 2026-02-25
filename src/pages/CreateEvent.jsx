import { useState } from "react";
import { useEvents } from "../context/EventContext";
import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";

const CreateEvent = () => {
  const { addEvent } = useEvents();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: "",
    type: "",
    date: "",
    location: "",
    host: "",
    description: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const hasEmptyField = Object.values(form).some((value) => !value.trim());
    if (hasEmptyField) {
      setError("Please fill in all fields.");
      return;
    }

    setError("");
    addEvent(form);
    navigate("/");
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
      <BackButton className="mb-4" />
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="mb-1 text-2xl font-bold text-slate-900">Create Event</h1>
        <p className="mb-5 text-sm text-slate-600">
          Fill the form to host a new community event.
        </p>
        {error ? <p className="mb-3 text-sm text-red-600">{error}</p> : null}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            required
            placeholder="Title"
            className="rounded-lg border border-slate-300 p-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:col-span-2"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <select
            required
            className="rounded-lg border border-slate-300 p-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="">Select Type</option>
            <option value="Workshop">Workshop</option>
            <option value="Music">Music</option>
            <option value="Fitness">Fitness</option>
            <option value="Sports">Sports</option>
            <option value="Meetup">Meetup</option>
            <option value="Social">Social</option>
            <option value="Entertainment">Entertainment</option>
          </select>
          <input
            required
            type="date"
            className="rounded-lg border border-slate-300 p-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
          <input
            required
            placeholder="Location"
            className="rounded-lg border border-slate-300 p-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
          />
          <input
            required
            placeholder="Host"
            className="rounded-lg border border-slate-300 p-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            value={form.host}
            onChange={(e) => setForm({ ...form, host: e.target.value })}
          />
          <textarea
            required
            placeholder="Description"
            className="min-h-32 rounded-lg border border-slate-300 p-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:col-span-2"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <button className="rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white hover:bg-blue-700 sm:col-span-2">
            Create Event
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateEvent;
