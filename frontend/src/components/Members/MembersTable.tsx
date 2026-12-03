
import { Eye, Pencil, Trash2, Users } from "lucide-react";
import { Member } from "@/types/member";

interface MembersTableProps {
  members: Member[];
  loading: boolean;
  onView: (member: Member) => void;
  onEdit: (member: Member) => void;
  onDelete: (member: Member) => void;
}

export default function MembersTable({
  members,
  loading,
  onView,
  onEdit,
  onDelete,
}: MembersTableProps) {
  if (loading) {
    return (
      <div className="rounded-2xl border bg-white p-12 text-center text-slate-500">
        Loading members...
      </div>
    );
  }

  if (members.length === 0) {
    return (
      <div className="rounded-2xl border bg-white p-12 text-center">
        <Users className="mx-auto mb-3 text-slate-400" size={35} />
        <h3 className="font-semibold text-slate-700">
          No members found
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Add a member or try another search.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full min-w-[700px] text-left">
        <thead className="bg-slate-50 text-sm text-slate-600">
          <tr>
            <th className="px-6 py-4">ID</th>
            <th className="px-6 py-4">Name</th>
            <th className="px-6 py-4">Student ID</th>
            <th className="px-6 py-4">Phone</th>
            <th className="px-6 py-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {members.map((member) => (
            <tr key={member.id} className="hover:bg-slate-50">
              <td className="px-6 py-4 text-sm text-slate-600">
                {member.id}
              </td>
              <td className="px-6 py-4 text-sm font-semibold text-slate-800">
                {member.name}
              </td>
              <td className="px-6 py-4 text-sm text-slate-600">
                {member.student_id}
              </td>
              <td className="px-6 py-4 text-sm text-slate-600">
                {member.phone}
              </td>
              <td className="px-6 py-4">
                <div className="flex justify-center gap-2">
                  <button
                    onClick={() => onView(member)}
                    title="View"
                    className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                  >
                    <Eye size={17} />
                  </button>

                  <button
                    onClick={() => onEdit(member)}
                    title="Edit"
                    className="rounded-lg p-2 text-violet-600 hover:bg-violet-50"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    onClick={() => onDelete(member)}
                    title="Delete"
                    className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
