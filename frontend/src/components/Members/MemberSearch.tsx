
import { Search, RefreshCw } from "lucide-react";

interface MemberSearchProps {
  keyword: string;
  onKeywordChange: (value: string) => void;
  onReset: () => void;
}

export default function MemberSearch({
  keyword,
  onKeywordChange,
  onReset,
}: MemberSearchProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={keyword}
            onChange={(e) => onKeywordChange(e.target.value)}
            placeholder="Search by name, student ID or phone..."
            className="w-full rounded-lg border border-slate-300 px-4 py-3 pl-11 text-sm text-black outline-none focus:border-violet-500"
          />
        </div>

        <button
          type="button"
          onClick={onReset}
          className="flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
        >
          <RefreshCw size={16} />
          Reset
        </button>
      </div>
    </div>
  );
}
