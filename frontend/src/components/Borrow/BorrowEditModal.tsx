
"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

import type {
  BorrowRecord,
  BorrowBook,
  BorrowMember,
  BorrowFormData,
} from "@/types/borrow";

interface Props {
  record: BorrowRecord;
  books: BorrowBook[];
  members: BorrowMember[];
  loading: boolean;
  error: string;
  onClose: () => void;
  onSubmit: (data: BorrowFormData) => void;
}

export default function BorrowEditModal({
  record,
  books,
  members,
  loading,
  error,
  onClose,
  onSubmit,
}: Props) {
  const [form, setForm] = useState<BorrowFormData>({
    book_id: String(record.book_id),
    member_id: String(record.member_id),
    issue_date: record.issue_date.slice(0, 10),
    due_date: record.due_date.slice(0, 10),
  });

  useEffect(() => {
    setForm({
      book_id: String(record.book_id),
      member_id: String(record.member_id),
      issue_date: record.issue_date.slice(0, 10),
      due_date: record.due_date.slice(0, 10),
    });
  }, [record]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (form.due_date < form.issue_date) {
      return;
    }

    onSubmit(form);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">
            Edit Borrow Record
          </h2>

          <button
            onClick={onClose}
            disabled={loading}
            className="text-gray-500 hover:text-gray-800"
          >
            <X size={22} />
          </button>
        </div>

        {error && (
          <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Select Book
            </label>

            <select
              name="book_id"
              value={form.book_id}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:border-blue-500"
            >
              {books.map((book) => (
                <option
                  key={book.id}
                  value={book.id}
                  disabled={
                    record.status === "borrowed" &&
                    book.quantity < 1 &&
                    book.id !== record.book_id
                  }
                >
                  {book.title} — Available: {book.quantity}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Select Member
            </label>

            <select
              name="member_id"
              value={form.member_id}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:border-blue-500"
            >
              {members.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name} ({member.student_id})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Issue Date
            </label>

            <input
              type="date"
              name="issue_date"
              value={form.issue_date}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Due Date
            </label>

            <input
              type="date"
              name="due_date"
              value={form.due_date}
              onChange={handleChange}
              min={form.issue_date}
              required
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:border-blue-500"
            />
          </div>

          {form.due_date < form.issue_date && (
            <p className="text-sm text-red-600">
              Due date cannot be earlier than issue date.
            </p>
          )}

          <div className="flex justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading || form.due_date < form.issue_date}
              className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Updating..." : "Update Record"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
