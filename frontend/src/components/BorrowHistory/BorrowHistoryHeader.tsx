
import { BookOpen, BookCheck, History } from "lucide-react";

interface Props {
  total: number;
  borrowed: number;
  returned: number;
}

export default function BorrowHistoryHeader({
  total,
  borrowed,
  returned,
}: Props) {
  const stats = [
    {
      title: "Total Records",
      value: total,
      icon: History,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Currently Borrowed",
      value: borrowed,
      icon: BookOpen,
      color: "bg-amber-100 text-amber-600",
    },
    {
      title: "Returned Books",
      value: returned,
      icon: BookCheck,
      color: "bg-green-100 text-green-600",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Borrow History
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          View and manage all book borrowing records.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">
                    {item.title}
                  </p>

                  <h2 className="mt-2 text-2xl font-bold text-gray-900">
                    {item.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${item.color}`}>
                  <Icon size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
