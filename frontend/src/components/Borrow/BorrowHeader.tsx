
import { BookUp, History } from "lucide-react";

interface BorrowHeaderProps {
  totalRecords: number;
  activeBorrows: number;
}

export default function BorrowHeader({
  totalRecords,
  activeBorrows,
}: BorrowHeaderProps) {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
          <BookUp size={25} />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Borrow Book
          </h1>
          <p className="text-sm text-slate-500">
            Issue books and manage borrowing records
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <History className="text-violet-600" size={22} />
            <p className="text-sm text-slate-500">Total Borrow Records</p>
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-800">
            {totalRecords}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <BookUp className="text-amber-600" size={22} />
            <p className="text-sm text-slate-500">Currently Borrowed</p>
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-800">
            {activeBorrows}
          </p>
        </div>
      </div>
    </div>
  );
}
