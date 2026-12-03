
import { X, BookOpen } from "lucide-react";
import { BorrowRecord } from "@/types/borrow";

interface Props {
  record: BorrowRecord;
  onClose: () => void;
}

export default function BorrowDetailsModal({
  record,
  onClose,
}: Props) {
  const details = [
    { label: "Borrow Record ID", value: record.id },
    { label: "Book Name", value: record.book?.title || "Unavailable" },
    { label: "Author", value: record.book?.author || "Unavailable" },
    { label: "Member Name", value: record.member?.name || "Unavailable" },
    { label: "Student ID", value: record.member?.student_id || "Unavailable" },
    { label: "Issue Date", value: record.issue_date },
    { label: "Due Date", value: record.due_date },
    { label: "Return Date", value: record.return_date || "Not returned yet" },
    { label: "Status", value: record.status },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b p-5">
          <div className="flex items-center gap-3">
            <BookOpen className="text-violet-600" />
            <h2 className="text-lg font-bold text-slate-800">
              Borrow Details
            </h2>
          </div>

          <button onClick={onClose}>
            <X className="text-slate-600" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-5 p-6">
          {details.map((item) => (
            <div key={item.label}>
              <p className="text-xs text-slate-500">{item.label}</p>
              <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t p-5 text-right">
          <button
            onClick={onClose}
            className="rounded-lg bg-slate-800 px-5 py-2 text-sm font-semibold text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
