
import {
  BookOpen,
  Eye,
  Pencil,
  Trash2,
  Loader2,
} from "lucide-react";

import { Book } from "@/types/book";

interface BooksTableProps {
  books: Book[];
  loading: boolean;
  onView: (book: Book) => void;
  onEdit: (book: Book) => void;
  onDelete: (book: Book) => void;
}

export default function BooksTable({
  books,
  loading,
  onView,
  onEdit,
  onDelete,
}: BooksTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
        <div>
          <h2 className="font-bold text-slate-800">
            All Books
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            {books.length} books found
          </p>
        </div>

        <BookOpen size={22} className="text-violet-600" />
      </div>

      {loading ? (
        <div className="flex items-center justify-center gap-2 py-16 text-slate-500">
          <Loader2 size={20} className="animate-spin" />
          Loading books...
        </div>
      ) : books.length === 0 ? (
        <div className="flex flex-col items-center py-16 text-center">
          <BookOpen size={40} className="text-slate-300" />

          <h3 className="mt-4 font-semibold text-slate-700">
            No books found
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            No book records are available in the database.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase text-slate-500">
                <th className="px-6 py-4">Book</th>
                <th className="px-6 py-4">Author</th>
                <th className="px-6 py-4">ISBN</th>
                <th className="px-6 py-4">Quantity</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {books.map((book) => (
                <tr key={book.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                        <BookOpen size={20} />
                      </div>

                      <span className="text-sm font-semibold text-slate-800">
                        {book.title}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {book.author}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {book.isbn}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {book.quantity}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => onView(book)}
                        title="View"
                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        onClick={() => onEdit(book)}
                        title="Edit"
                        className="rounded-lg p-2 text-amber-600 hover:bg-amber-50"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => onDelete(book)}
                        title="Delete"
                        className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
