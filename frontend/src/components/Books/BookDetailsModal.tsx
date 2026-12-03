
import { X, BookOpen } from "lucide-react";
import { Book } from "@/types/book";

interface Props {
  book: Book;
  onClose: () => void;
}

export default function BookDetailsModal({
  book,
  onClose,
}: Props) {
  const details = [
    { label: "Book ID", value: book.id },
    { label: "Title", value: book.title },
    { label: "Author", value: book.author },
    { label: "ISBN", value: book.isbn },
    { label: "Quantity", value: book.quantity },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b p-6">
          <div className="flex items-center gap-3">
            <BookOpen className="text-violet-600" size={24} />
            <h2 className="text-lg font-bold text-black">
              Book Details
            </h2>
          </div>

          <button onClick={onClose} className="text-black">
            <X size={21} />
          </button>
        </div>

        <div className="space-y-4 p-6">
          {details.map((item) => (
            <div
              key={item.label}
              className="flex justify-between gap-4 border-b border-slate-100 pb-3"
            >
              <span className="text-sm font-medium text-black">
                {item.label}
              </span>

              <span className="text-sm text-black text-right">
                {item.value}
              </span>
            </div>
          ))}
        </div>

        <div className="flex justify-end p-6 pt-0">
          <button
            onClick={onClose}
            className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
