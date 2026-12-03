
"use client";

import { AlertTriangle, X } from "lucide-react";
import type { BorrowRecord } from "@/types/borrow";

interface Props {
  record: BorrowRecord;
  loading: boolean;
  error: string;
  onClose: () => void;
  onConfirm: () => void;
}

export default function DeleteBorrowModal({
  record,
  loading,
  error,
  onClose,
  onConfirm,
}: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">
            Delete Borrow Record
          </h2>

          <button
            onClick={onClose}
            disabled={loading}
            className="text-gray-500 hover:text-gray-800"
          >
            <X size={22} />
          </button>
        </div>

        <div className="mb-5 flex items-start gap-3">
          <div className="rounded-full bg-red-100 p-3 text-red-600">
            <AlertTriangle size={24} />
          </div>

          <div>
            <p className="font-medium text-gray-900">
              Are you sure you want to delete this record?
            </p>

            <p className="mt-2 text-sm text-gray-600">
              Book: {record.book.title}
            </p>

            <p className="text-sm text-gray-600">
              Member: {record.member.name}
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Status: {record.status}
            </p>
          </div>
        </div>

        {error && (
          <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            disabled={loading}
            className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            disabled={loading}
            className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-60"
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
