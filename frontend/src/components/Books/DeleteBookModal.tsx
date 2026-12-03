
import { AlertTriangle, X, Trash2, Loader2 } from "lucide-react";
import { useState } from "react";
import axios from "axios";
import api from "@/lib/api";
import { Book } from "@/types/book";

interface Props {
  book: Book;
  onClose: () => void;
  onSuccess: () => void;
}

export default function DeleteBookModal({
  book,
  onClose,
  onSuccess,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    setLoading(true);
    setError("");

    try {
      await api.delete(`/books/${book.id}`);

      await onSuccess();
      onClose();
    } catch (err: unknown) {
      console.error("Delete book error:", err);

      setError(
        axios.isAxiosError(err)
          ? err.response?.data?.message || "Failed to delete book."
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-red-100 p-3 text-red-600">
              <AlertTriangle size={23} />
            </div>

            <h2 className="text-lg font-bold text-black">
              Delete Book
            </h2>
          </div>

          <button onClick={onClose} className="text-black">
            <X size={20} />
          </button>
        </div>

        <p className="mt-5 text-sm text-black">
          Are you sure you want to delete{" "}
          <strong>{book.title}</strong>?
          This action cannot be undone.
        </p>

        {error && (
          <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            disabled={loading}
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-black"
          >
            Cancel
          </button>

          <button
            onClick={handleDelete}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Deleting...
              </>
            ) : (
              <>
                <Trash2 size={16} />
                Delete
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
