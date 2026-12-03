
"use client";

import {
  Eye,
  Pencil,
  Trash2,
  RotateCcw,
} from "lucide-react";

import type { BorrowRecord } from "@/types/borrow";

interface Props {
  records: BorrowRecord[];
  loading: boolean;
  onView: (record: BorrowRecord) => void;
  onEdit: (record: BorrowRecord) => void;
  onReturn: (record: BorrowRecord) => void;
  onDelete: (record: BorrowRecord) => void;
}

export default function BorrowHistoryTable({
  records,
  loading,
  onView,
  onEdit,
  onReturn,
  onDelete,
}: Props) {
  const formatDate = (date: string | null) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-GB");
  };

  if (loading) {
    return (
      <div className="rounded-xl bg-white p-10 text-center text-gray-500">
        Loading borrow history...
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-100 bg-white shadow-sm">
      <table className="w-full min-w-[1100px] text-left text-sm">
        <thead className="bg-gray-50 text-gray-600">
          <tr>
            <th className="px-5 py-4">ID</th>
            <th className="px-5 py-4">Book</th>
            <th className="px-5 py-4">Member</th>
            <th className="px-5 py-4">Issue Date</th>
            <th className="px-5 py-4">Due Date</th>
            <th className="px-5 py-4">Return Date</th>
            <th className="px-5 py-4">Status</th>
            <th className="px-5 py-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {records.length === 0 ? (
            <tr>
              <td
                colSpan={8}
                className="px-5 py-12 text-center text-gray-500"
              >
                No borrow history found.
              </td>
            </tr>
          ) : (
            records.map((record) => (
              <tr key={record.id} className="hover:bg-gray-50">
                <td className="px-5 py-4 font-medium text-gray-800">
                  #{record.id}
                </td>

                <td className="px-5 py-4 text-gray-800">
                  {record.book?.title ?? "Unavailable"}
                  <p className="text-xs text-gray-400">
                    {record.book?.author}
                  </p>
                </td>

                <td className="px-5 py-4 text-gray-700">
                  {record.member?.name ?? "Unavailable"}
                  <p className="text-xs text-gray-400">
                    {record.member?.student_id}
                  </p>
                </td>

                <td className="px-5 py-4 text-gray-600">
                  {formatDate(record.issue_date)}
                </td>

                <td className="px-5 py-4 text-gray-600">
                  {formatDate(record.due_date)}
                </td>

                <td className="px-5 py-4 text-gray-600">
                  {formatDate(record.return_date)}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      record.status === "borrowed"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {record.status}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-center justify-center gap-1">
                    <button
                      title="View"
                      onClick={() => onView(record)}
                      className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                    >
                      <Eye size={17} />
                    </button>

                    <button
                      title="Edit"
                      onClick={() => onEdit(record)}
                      className="rounded-lg p-2 text-amber-600 hover:bg-amber-50"
                    >
                      <Pencil size={17} />
                    </button>

                    {record.status === "borrowed" && (
                      <button
                        title="Return"
                        onClick={() => onReturn(record)}
                        className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                      >
                        <RotateCcw size={17} />
                      </button>
                    )}

                    <button
                      title="Delete"
                      onClick={() => onDelete(record)}
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
