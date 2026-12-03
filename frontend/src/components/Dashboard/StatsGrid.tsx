"use client";

import { useEffect, useState } from "react";
import {
  BookOpen,
  Users,
  BookCopy,
  BookCheck,
  ArrowUpRight,
} from "lucide-react";

import api from "@/lib/api";
import axios from "axios";

type Stats = {
  total_books: number;
  total_members: number;
  borrowed_books: number;
  available_books: number;
};

const initialStats: Stats = {
  total_books: 0,
  total_members: 0,
  borrowed_books: 0,
  available_books: 0,
};

const statItems = [
  {
    title: "Total Books",
    key: "total_books" as const,
    icon: BookOpen,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Total Members",
    key: "total_members" as const,
    icon: Users,
    color: "bg-violet-100 text-violet-600",
  },
  {
    title: "Borrowed Books",
    key: "borrowed_books" as const,
    icon: BookCopy,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Available Books",
    key: "available_books" as const,
    icon: BookCheck,
    color: "bg-green-100 text-green-600",
  },
];

export default function StatsGrid() {
  const [stats, setStats] = useState<Stats>(initialStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get("/dashboard/stats");

        setStats(response.data);
      } catch (err: unknown) {
        console.error("Failed to fetch dashboard statistics:", err);

        if (axios.isAxiosError(err)) {
          setError(
            err.response?.data?.message ||
              "Failed to load dashboard statistics."
          );
        } else {
          setError("Something went wrong.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div>
      {error && (
        <p className="mb-4 text-sm text-red-600">{error}</p>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statItems.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <Icon size={24} />
                </div>

                <ArrowUpRight
                  size={20}
                  className="text-slate-400"
                />
              </div>

              <p className="mt-5 text-sm font-medium text-slate-500">
                {stat.title}
              </p>

              <h2 className="mt-1 text-3xl font-bold text-slate-800">
                {loading
                  ? "..."
                  : stats[stat.key].toLocaleString()}
              </h2>
            </div>
          );
        })}
      </div>
    </div>
  );
}