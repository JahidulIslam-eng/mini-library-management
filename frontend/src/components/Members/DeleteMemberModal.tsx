
"use client";

import { useState } from "react";
import { AlertTriangle, Loader2 } from "lucide-react";
import axios from "axios";
import api from "@/lib/api";
import { Member } from "@/types/member";

interface Props {
  member: Member;
  onClose: () => void;
  onSuccess: () => void;
}

export default function DeleteMemberModal({
  member,
  onClose,
  onSuccess,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    setLoading(true);
    setError("");

    try {
      await api.delete(`/members/${member.id}`);
      await onSuccess();
      onClose();
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message || "Failed to delete member."
        );
      } else {
        setError("Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-center gap-3">
          <AlertTriangle className="text-red-500" size={28} />
          <h2 className="text-lg font-bold text-slate-800">
            Delete Member?
          </h2>
        </div>

        <p className="mt-4 text-sm text-slate-600">
          Are you sure you want to delete{" "}
          <strong>{member.name}</strong>?
        </p>

        {error && (
          <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            disabled={loading}
            className="rounded-lg border px-5 py-2 text-sm font-semibold text-slate-700"
          >
            Cancel
          </button>

          <button
            onClick={handleDelete}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Deleting...
              </>
            ) : (
              "Delete"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
