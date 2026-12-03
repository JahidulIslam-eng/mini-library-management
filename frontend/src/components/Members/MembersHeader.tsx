
import { UserPlus, Users } from "lucide-react";

interface MembersHeaderProps {
  onAddMember: () => void;
}

export default function MembersHeader({
  onAddMember,
}: MembersHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <div className="flex items-center gap-2">
          <Users className="text-violet-600" size={25} />
          <h1 className="text-2xl font-bold text-slate-800">
            Member Management
          </h1>
        </div>
        <p className="mt-1 text-sm text-slate-500">
          Manage library members
        </p>
      </div>

      <button
        onClick={onAddMember}
        className="flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
      >
        <UserPlus size={18} />
        Add New Member
      </button>
    </div>
  );
}
