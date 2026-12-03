
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";

import api from "@/lib/api";
import { Member } from "@/types/member";

import MembersHeader from "@/components/Members/MembersHeader";
import MemberSearch from "@/components/Members/MemberSearch";
import MembersTable from "@/components/Members/MembersTable";
import MemberModal from "@/components/Members/MemberModal";
import MemberDetailsModal from "@/components/Members/MemberDetailsModal";
import DeleteMemberModal from "@/components/Members/DeleteMemberModal";

type ModalType = "add" | "edit" | "view" | "delete" | null;

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");

  const [modalType, setModalType] = useState<ModalType>(null);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  const fetchMembers = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get<Member[]>("/members");
      setMembers(response.data);
    } catch (err: unknown) {
      console.error("Fetch members error:", err);

      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message || "Failed to load members."
        );
      } else {
        setError("Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMembers();
  }, [fetchMembers]);

  const filteredMembers = useMemo(() => {
    const search = keyword.trim().toLowerCase();

    if (!search) return members;

    return members.filter((member) =>
      [
        member.name,
        member.student_id,
        member.phone,
        String(member.id),
      ].some((value) => value?.toLowerCase().includes(search))
    );
  }, [members, keyword]);

  const closeModal = () => {
    setModalType(null);
    setSelectedMember(null);
  };

  const openModal = (type: ModalType, member: Member | null = null) => {
    setSelectedMember(member);
    setModalType(type);
  };

  return (
    <div className="space-y-6 p-6">
      <MembersHeader
        onAddMember={() => openModal("add")}
      />

      <MemberSearch
        keyword={keyword}
        onKeywordChange={setKeyword}
        onReset={() => setKeyword("")}
      />

      {error && (
        <div className="flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          <span>{error}</span>
          <button
            onClick={fetchMembers}
            className="font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      <MembersTable
        members={filteredMembers}
        loading={loading}
        onView={(member) => openModal("view", member)}
        onEdit={(member) => openModal("edit", member)}
        onDelete={(member) => openModal("delete", member)}
      />

      {modalType === "add" && (
        <MemberModal
          key="new"
          onClose={closeModal}
          onSuccess={fetchMembers}
        />
      )}

      {modalType === "edit" && selectedMember && (
        <MemberModal
          key={selectedMember.id}
          member={selectedMember}
          onClose={closeModal}
          onSuccess={fetchMembers}
        />
      )}

      {modalType === "view" && selectedMember && (
        <MemberDetailsModal
          member={selectedMember}
          onClose={closeModal}
        />
      )}

      {modalType === "delete" && selectedMember && (
        <DeleteMemberModal
          member={selectedMember}
          onClose={closeModal}
          onSuccess={fetchMembers}
        />
      )}
    </div>
  );
}
