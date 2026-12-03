
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

import api from "@/lib/api";

import WelcomeSection from "@/components/Dashboard/WelcomeSection";
import StatsGrid from "@/components/Dashboard/StatsGrid";
import RecentBorrowRecords from "@/components/Dashboard/RecentBorrowRecords";

type User = {
  id: number;
  name: string;
  email: string;
};

export default function DashboardPage() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get("/user");
        setUser(response.data);
      } catch (error) {
        if (
          axios.isAxiosError(error) &&
          error.response?.status === 401
        ) {
          router.replace("/login");
        } else {
          console.error("Failed to fetch user:", error);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [router]);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-slate-500">Loading dashboard...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="space-y-8">
      <WelcomeSection user={user} />
      <StatsGrid />
      <RecentBorrowRecords />
    </div>
  );
}
