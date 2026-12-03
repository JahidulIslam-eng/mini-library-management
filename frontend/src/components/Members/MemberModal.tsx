
"use client";

import { useState } from "react";
import { Loader2, UserPlus, Pencil, X } from "lucide-react";
import axios from "axios";
import api from "@/lib/api";
import { Member } from "@/types/member";

interface MemberModalProps {
  onClose: () => void;
  onSuccess: () => void;
  member?: Member | null;
}

export default function MemberModal({
  onClose,
  onSuccess,
  member = null,
}: MemberModalProps) {
  const isEdit = Boolean(member);

  const [form, setForm] = useState({
    name: member?.name ?? "",
    student_id: member?.student_id ?? "",
    phone: member?.phone ?? "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const payload = {
      name: form.name.trim(),
      student_id: form.student_id.trim(),
      phone: form.phone.trim(),
    };

    try {
      if (isEdit && member) {
        await api.put(`/members/${member.id}`, payload);
      } else {
        await api.post("/members", payload);
      }

      onSuccess();
      onClose();
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const errors = err.response?.data?.errors;

        setError(
          errors
            ? Object.values(errors).flat().join(" ")
            : err.response?.data?.message || "Failed to save member."
        );
      } else {
        setError("Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-black outline-none focus:border-violet-500";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b px-6 py-5">
          <div className="flex items-center gap-3">
            {isEdit ? (
              <Pencil className="text-violet-600" />
            ) : (
              <UserPlus className="text-violet-600" />
            )}

            <h2 className="text-lg font-bold text-black">
              {isEdit ? "Edit Member" : "Add New Member"}
            </h2>
          </div>

          <button onClick={onClose} disabled={loading}>
            <X className="text-slate-600" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {error && (
            <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <div>
            <label className="mb-2 block text-sm font-medium text-black">
              Member Name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter member name"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-black">
              Student ID
            </label>
            <input
              name="student_id"
              value={form.student_id}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter student ID"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-black">
              Phone Number
            </label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter phone number"
              required
            />
          </div>

          <div className="flex justify-end gap-3 border-t pt-5">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-lg border px-5 py-2.5 text-sm font-semibold text-slate-700"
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
                  <Loader2 size={17} className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  {isEdit ? <Pencil size={17} /> : <UserPlus size={17} />}
                  {isEdit ? "Update Member" : "Save Member"}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
