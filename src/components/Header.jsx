import { RefreshCw } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 flex flex-col md:flex-row justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Review Intelligence
        </h1>
        <p className="text-slate-500 mt-1">
          Ecommerce Review Analytics Dashboard
        </p>
      </div>

      <div className="flex gap-3 mt-4 md:mt-0">
        <select className="border rounded-xl px-3 py-2">
          <option>Last 30 Days</option>
        </select>

        <select className="border rounded-xl px-3 py-2">
          <option>All Platforms</option>
        </select>

        <button className="bg-indigo-600 text-white px-4 rounded-xl flex items-center gap-2">
          <RefreshCw size={18} />
          Refresh
        </button>
      </div>
    </header>
  );
}