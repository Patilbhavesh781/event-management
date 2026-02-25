import { useEvents } from "../context/EventContext";

const FilterBar = () => {
  const { filters, setFilters } = useEvents();

  return (
    <div className="mb-6 grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-3">
      <select
        className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        value={filters.type}
        onChange={(e) => setFilters({ ...filters, type: e.target.value })}
      >
        <option value="">All Types</option>
        <option value="Workshop">Workshop</option>
        <option value="Music">Music</option>
        <option value="Fitness">Fitness</option>
        <option value="Sports">Sports</option>
        <option value="Meetup">Meetup</option>
        <option value="Social">Social</option>
        <option value="Entertainment">Entertainment</option>
      </select>

      <input
        type="text"
        placeholder="Location"
        className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        value={filters.location}
        onChange={(e) => setFilters({ ...filters, location: e.target.value })}
      />

      <input
        type="date"
        className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        value={filters.date}
        onChange={(e) => setFilters({ ...filters, date: e.target.value })}
      />
    </div>
  );
};

export default FilterBar;
