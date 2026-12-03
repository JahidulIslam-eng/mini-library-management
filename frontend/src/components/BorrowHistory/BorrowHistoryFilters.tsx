
"use client";

import { Search, RotateCcw } from "lucide-react";

interface Props {
  keyword: string;
  status: string;
  onKeywordChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onReset: () => void;
}

export default function BorrowHistoryFilters({
  keyword,
  status,
  onKeywordChange,
  onStatusChange,
  onReset,
}: Props) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm md:flex-row">
      <div className="relative flex-1">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          value={keyword}
          onChange={(e) => onKeywordChange(e.target.value)}
          placeholder="Search book, member, student ID..."
          className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm text-gray-900 outline-none focus:border-blue-500"
        />
      </div>

      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500"
      >
        <option value="all">All Records</option>
        <option value="borrowed">Currently Borrowed</option>
        <option value="returned">Returned</option>
      </select>

      <button
        onClick={onReset}
        className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50"
      >
        <RotateCcw size={16} />
        Reset
      </button>
    </div>
  );
}
