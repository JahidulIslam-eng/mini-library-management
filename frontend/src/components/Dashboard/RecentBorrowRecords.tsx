
"use client";

import { useEffect, useState } from "react";
import { BookOpen, Clock } from "lucide-react";
import axios from "axios";

import api from "@/lib/api";

type BorrowRecord = {
  id: number;
  issue_date: string;
  due_date: string;
  return_date: string | null;
  status: string;
  book: {
    id: number;
    title: string;
  } | null;
  member: {
    id: number;
    name: string;
  } | null;
};

export default function RecentBorrowRecords() {
  const [records, setRecords] = useState<BorrowRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRecentRecords = async () => {
      try {
        const response = await api.get(
          "/dashboard/recent-borrow-records"
        );

        setRecords(response.data);
      } catch (err: unknown) {
        console.error("Failed to fetch recent borrow records:", err);

        if (axios.isAxiosError(err)) {
          setError(
            err.response?.data?.message ||
              "Failed to load borrow records."
          );
        } else {
          setError("Something went wrong.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchRecentRecords();
  }, []);

  const formatDate = (date: string) => {
    return date.split("T")[0];
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Recent Borrow Records
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Latest book borrowing activities
          </p>
        </div>

        <Clock size={21} className="text-violet-600" />
      </div>

      {loading ? (
        <div className="py-10 text-center text-sm text-slate-500">
          Loading borrow records...
        </div>
      ) : error ? (
        <div className="py-10 text-center text-sm text-red-600">
          {error}
        </div>
      ) : records.length === 0 ? (
        <div className="mt-8 flex flex-col items-center justify-center py-10 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-violet-50">
            <BookOpen size={30} className="text-violet-500" />
          </div>

          <h3 className="mt-4 font-semibold text-slate-700">
            No borrow records yet
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            Borrowing activities will appear here.
          </p>
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th className="pb-3 font-semibold">Book</th>
                <th className="pb-3 font-semibold">Member</th>
                <th className="pb-3 font-semibold">Issue Date</th>
                <th className="pb-3 font-semibold">Due Date</th>
                <th className="pb-3 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody>
              {records.map((record) => (
                <tr
                  key={record.id}
                  className="border-b border-slate-100 last:border-0"
                >
                  <td className="py-4 pr-4 text-sm font-medium text-slate-800">
                    {record.book?.title || "Unknown Book"}
                  </td>

                  <td className="py-4 pr-4 text-sm text-slate-600">
                    {record.member?.name || "Unknown Member"}
                  </td>

                  <td className="py-4 pr-4 text-sm text-slate-600">
                    {formatDate(record.issue_date)}
                  </td>

                  <td className="py-4 pr-4 text-sm text-slate-600">
                    {formatDate(record.due_date)}
                  </td>

                  <td className="py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        record.status === "borrowed"
                          ? "bg-orange-100 text-orange-700"
                          : record.status === "returned"
                          ? "bg-green-100 text-green-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}