
import { Search, RefreshCw } from "lucide-react";

interface BookSearchProps {
  searchType: string;
  keyword: string;
  onSearchTypeChange: (value: string) => void;
  onKeywordChange: (value: string) => void;
  onSearch: (e: React.FormEvent<HTMLFormElement>) => void;
  onReset: () => void;
}

export default function BookSearch({
  searchType,
  keyword,
  onSearchTypeChange,
  onKeywordChange,
  onSearch,
  onReset,
}: BookSearchProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <form
        onSubmit={onSearch}
        className="flex flex-col gap-3 md:flex-row"
      >
        <select
          value={searchType}
          onChange={(e) => onSearchTypeChange(e.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-violet-500 md:w-44"
        >
          <option value="title">Title</option>
          <option value="author">Author</option>
          <option value="isbn">ISBN</option>
        </select>

        <div className="relative flex-1">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={keyword}
            onChange={(e) => onKeywordChange(e.target.value)}
            placeholder="Search books..."
            className="w-full rounded-lg border border-slate-300 py-3 pl-11 pr-4 text-sm outline-none focus:border-violet-500 text-black"
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-slate-800 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-700"
        >
          Search
        </button>

        <button
          type="button"
          onClick={onReset}
          className="flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
        >
          <RefreshCw size={16} />
          Reset
        </button>
      </form>
    </div>
  );
}
