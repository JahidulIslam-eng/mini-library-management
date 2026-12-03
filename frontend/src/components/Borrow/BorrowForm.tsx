
"use client";

import { useState } from "react";
import { BookPlus, Loader2 } from "lucide-react";
import {
  BorrowBook,
  BorrowMember,
  BorrowFormData,
} from "@/types/borrow";

interface BorrowFormProps {
  books: BorrowBook[];
  members: BorrowMember[];
  loading: boolean;
  onSubmit: (data: BorrowFormData) => Promise<void>;
}

export default function BorrowForm({
  books,
  members,
  loading,
  onSubmit,
}: BorrowFormProps) {
  const [form, setForm] = useState<BorrowFormData>({
    book_id: "",
    member_id: "",
    issue_date: "",
    due_date: "",
  });

  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.book_id || !form.member_id) {
      setError("Please select a book and a member.");
      return;
    }

    if (form.due_date < form.issue_date) {
      setError("Due date cannot be before issue date.");
      return;
    }

    try {
      await onSubmit(form);

      setForm({
        book_id: "",
        member_id: "",
        issue_date: "",
        due_date: "",
      });
      setError("");
    } catch {
      // The parent displays API errors.
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-black outline-none focus:border-violet-500";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-2">
        <BookPlus className="text-violet-600" size={22} />
        <h2 className="text-lg font-bold text-slate-800">
          Issue a Book
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Select Book
            </label>

            <select
              name="book_id"
              value={form.book_id}
              onChange={handleChange}
              className={inputClass}
              required
            >
              <option value="">Choose a book</option>
              {books.map((book) => (
                <option
                  key={book.id}
                  value={book.id}
                  disabled={book.quantity <= 0}
                >
                  {book.title} — {book.author} (Available: {book.quantity})
                </option>
              ))}
            </select>

            {books.length === 0 && (
              <p className="mt-1 text-xs text-amber-600">
                No books available in the database.
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Select Member
            </label>

            <select
              name="member_id"
              value={form.member_id}
              onChange={handleChange}
              className={inputClass}
              required
            >
              <option value="">Choose a member</option>
              {members.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name} — {member.student_id}
                </option>
              ))}
            </select>

            {members.length === 0 && (
              <p className="mt-1 text-xs text-amber-600">
                No members available in the database.
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Issue Date
            </label>

            <input
              type="date"
              name="issue_date"
              value={form.issue_date}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Due Date
            </label>

            <input
              type="date"
              name="due_date"
              value={form.due_date}
              onChange={handleChange}
              min={form.issue_date || undefined}
              className={inputClass}
              required
            />
          </div>
        </div>

        <div className="flex justify-end border-t pt-5">
          <button
            type="submit"
            disabled={
              loading ||
              books.length === 0 ||
              members.length === 0
            }
            className="flex items-center gap-2 rounded-lg bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 size={17} className="animate-spin" />
                Issuing...
              </>
            ) : (
              <>
                <BookPlus size={17} />
                Borrow Book
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
