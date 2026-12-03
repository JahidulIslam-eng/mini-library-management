
"use client";

import { Eye, Pencil, Trash2, RotateCcw } from "lucide-react";
import type { BorrowRecord } from "@/types/borrow";

interface Props {
  records: BorrowRecord[];
  loading: boolean;
  onView: (record: BorrowRecord) => void;
  onEdit: (record: BorrowRecord) => void;
  onDelete: (record: BorrowRecord) => void;
  onReturn: (record: BorrowRecord) => void;
}

export default function BorrowTable({
  records,
  loading,
  onView,
  onEdit,
  onDelete,
  onReturn,
}: Props) {
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="rounded-xl bg-white p-10 text-center text-gray-500 shadow">
        Loading borrow records...
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow">
      <table className="w-full min-w-[950px] text-left text-sm">
        <thead className="bg-gray-50 text-gray-600">
          <tr>
            <th className="px-5 py-4">ID</th>
            <th className="px-5 py-4">Book</th>
            <th className="px-5 py-4">Member</th>
            <th className="px-5 py-4">Issue Date</th>
            <th className="px-5 py-4">Due Date</th>
            <th className="px-5 py-4">Status</th>
            <th className="px-5 py-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {records.length === 0 ? (
            <tr>
              <td
                colSpan={7}
                className="px-5 py-10 text-center text-gray-500"
              >
                No borrow records found.
              </td>
            </tr>
          ) : (
            records.map((record) => (
              <tr key={record.id} className="hover:bg-gray-50">
                <td className="px-5 py-4 font-medium text-gray-800">
                  #{record.id}
                </td>

                <td className="px-5 py-4 text-gray-800">
                  {record.book?.title ?? "Book unavailable"}
                </td>

                <td className="px-5 py-4 text-gray-700">
                  <div>{record.member?.name ?? "Member unavailable"}</div>
                  <div className="text-xs text-gray-400">
                    {record.member?.student_id}
                  </div>
                </td>

                <td className="px-5 py-4 text-gray-600">
                  {formatDate(record.issue_date)}
                </td>

                <td className="px-5 py-4 text-gray-600">
                  {formatDate(record.due_date)}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      record.status === "borrowed"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {record.status}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => onView(record)}
                      title="View"
                      className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                    >
                      <Eye size={17} />
                    </button>

                    <button
                      onClick={() => onEdit(record)}
                      title="Edit"
                      className="rounded-lg p-2 text-amber-600 hover:bg-amber-50"
                    >
                      <Pencil size={17} />
                    </button>

                    {record.status === "borrowed" && (
                      <button
                        onClick={() => onReturn(record)}
                        title="Return Book"
                        className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                      >
                        <RotateCcw size={17} />
                      </button>
                    )}

                    <button
                      onClick={() => onDelete(record)}
                      title="Delete"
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

