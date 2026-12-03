
import { X, UserRound } from "lucide-react";
import { Member } from "@/types/member";

interface Props {
  member: Member;
  onClose: () => void;
}

export default function MemberDetailsModal({ member, onClose }: Props) {
  const details = [
    { label: "Member ID", value: member.id },
    { label: "Name", value: member.name },
    { label: "Student ID", value: member.student_id },
    { label: "Phone", value: member.phone },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b p-5">
          <div className="flex items-center gap-3">
            <UserRound className="text-violet-600" />
            <h2 className="text-lg font-bold text-slate-800">
              Member Details
            </h2>
          </div>

          <button onClick={onClose}>
            <X className="text-slate-600" />
          </button>
        </div>

        <div className="space-y-4 p-6">
          {details.map((item) => (
            <div key={item.label}>
              <p className="text-xs font-medium text-slate-500">
                {item.label}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t p-5 text-right">
          <button
            onClick={onClose}
            className="rounded-lg bg-slate-800 px-5 py-2 text-sm font-semibold text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
