"use client";

import { useEffect, useState } from "react";
import { Search, Bell } from "lucide-react";
import axios from "axios";

import api from "@/lib/api";
import LogoutButton from "@/components/Auth/LogoutButton";

type User = {
  id: number;
  name: string;
  email: string;
};

export default function Header() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get("/user");
        setUser(response.data);
      } catch (error) {
        if (axios.isAxiosError(error)) {
          console.error("Failed to fetch admin information:", error.response?.data);
        }
      }
    };

    fetchUser();
  }, []);

  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
      {/* Page Title */}
      <div>
        <h2 className="text-xl font-bold text-slate-800">
          Library Management System
        </h2>

        <p className="text-sm text-slate-500">
          Manage your library activities
        </p>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-5">
        

        <Bell size={21} className="text-slate-600" />

        {/* Admin Profile */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-700">
            {user?.name?.charAt(0).toUpperCase() || "A"}
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">
              {user?.name || "Loading..."}
            </p>

            <p className="text-xs text-slate-500">
              {user?.email || " "}
            </p>
          </div>
        </div>

        <LogoutButton />
      </div>
    </header>
  );
}