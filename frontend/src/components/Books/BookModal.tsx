
"use client";

import { useState } from "react";
import {
  X,
  BookPlus,
  Loader2,
  Pencil,
} from "lucide-react";

import axios from "axios";
import api from "@/lib/api";
import { Book } from "@/types/book";

interface BookModalProps {
  onClose: () => void;
  onSuccess: () => void;
  book?: Book | null;
}

export default function BookModal({
  onClose,
  onSuccess,
  book = null,
}: BookModalProps) {
  const isEdit = Boolean(book);

  const [form, setForm] = useState({
    title: book?.title ?? "",
    author: book?.author ?? "",
    isbn: book?.isbn ?? "",
    quantity: String(book?.quantity ?? 1),
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    const payload = {
      title: form.title.trim(),
      author: form.author.trim(),
      isbn: form.isbn.trim(),
      quantity: Number(form.quantity),
    };

    try {
      if (isEdit && book) {
        await api.put(`/books/${book.id}`, payload);
      } else {
        await api.post("/books", payload);
      }

      onSuccess();
      onClose();

    } catch (err: unknown) {
      console.error("Book save error:", err);

      if (axios.isAxiosError(err)) {
        const validationErrors = err.response?.data?.errors;

        if (validationErrors) {
          setError(
            Object.values(validationErrors)
              .flat()
              .join(" ")
          );
        } else {
          setError(
            err.response?.data?.message ||
              "Failed to save book."
          );
        }
      } else {
        setError("Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-black placeholder:text-gray-500 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100";

  const labelClass =
    "mb-2 block text-sm font-medium text-black";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

      <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-5">

          <div className="flex items-center gap-3">

            <div className="rounded-lg bg-violet-100 p-2 text-violet-600">
              {isEdit ? (
                <Pencil size={22} />
              ) : (
                <BookPlus size={22} />
              )}
            </div>

            <div>
              <h2 className="text-lg font-bold text-black">
                {isEdit ? "Edit Book" : "Add New Book"}
              </h2>

              <p className="text-xs text-black">
                {isEdit
                  ? "Update book information"
                  : "Enter book information"}
              </p>
            </div>

          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="rounded-lg p-2 text-black hover:bg-slate-100"
          >
            <X size={20} />
          </button>

        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5 p-6"
        >

          {/* Error */}
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Title */}
          <div>
            <label className={labelClass}>
              Book Title
            </label>

            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter book title"
              className={inputClass}
              maxLength={200}
              required
            />
          </div>

          {/* Author */}
          <div>
            <label className={labelClass}>
              Author
            </label>

            <input
              type="text"
              name="author"
              value={form.author}
              onChange={handleChange}
              placeholder="Enter author name"
              className={inputClass}
              maxLength={150}
              required
            />
          </div>

          {/* ISBN */}
          <div>
            <label className={labelClass}>
              ISBN
            </label>

            <input
              type="text"
              name="isbn"
              value={form.isbn}
              onChange={handleChange}
              placeholder="Enter ISBN"
              className={inputClass}
              maxLength={50}
              required
            />
          </div>

          {/* Quantity */}
          <div>
            <label className={labelClass}>
              Quantity
            </label>

            <input
              type="number"
              name="quantity"
              value={form.quantity}
              onChange={handleChange}
              placeholder="Enter quantity"
              min="0"
              step="1"
              className={inputClass}
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 border-t pt-5">

            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-black hover:bg-slate-50 disabled:opacity-60"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2
                    size={17}
                    className="animate-spin"
                  />
                  Saving...
                </>
              ) : (
                <>
                  {isEdit ? (
                    <Pencil size={17} />
                  ) : (
                    <BookPlus size={17} />
                  )}

                  {isEdit ? "Update Book" : "Save Book"}
                </>
              )}
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}

