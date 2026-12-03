
import { Plus } from "lucide-react";

interface BooksHeaderProps {
  onAddBook: () => void;
}

export default function BooksHeader({
  onAddBook,
}: BooksHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Book Management
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Manage your library books and inventory.
        </p>
      </div>

      <button
        onClick={onAddBook}
        className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
      >
        <Plus size={19} />
        Add New Book
      </button>
    </div>
  );
}
