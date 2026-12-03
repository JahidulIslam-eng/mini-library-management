
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import api from "@/lib/api";

import type {
  BorrowRecord,
  BorrowBook,
  BorrowMember,
  BorrowFormData,
} from "@/types/borrow";

import BorrowHistoryHeader from "@/components/BorrowHistory/BorrowHistoryHeader";
import BorrowHistoryFilters from "@/components/BorrowHistory/BorrowHistoryFilters";
import BorrowHistoryTable from "@/components/BorrowHistory/BorrowHistoryTable";

import BorrowDetailsModal from "@/components/Borrow/BorrowDetailsModal";
import BorrowEditModal from "@/components/Borrow/BorrowEditModal";
import DeleteBorrowModal from "@/components/Borrow/DeleteBorrowModal";

type ModalType = "view" | "edit" | "delete" | null;

export default function BorrowHistoryPage() {
  const [records, setRecords] = useState<BorrowRecord[]>([]);
  const [books, setBooks] = useState<BorrowBook[]>([]);
  const [members, setMembers] = useState<BorrowMember[]>([]);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const [keyword, setKeyword] = useState("");
  const [status, setStatus] = useState("all");

  const [selectedRecord, setSelectedRecord] =
    useState<BorrowRecord | null>(null);

  const [modalType, setModalType] = useState<ModalType>(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const getErrorMessage = (err: any) => {
    const errors = err.response?.data?.errors;

    if (errors) {
      const firstError = Object.values(errors)[0] as string[];
      return firstError?.[0] || "Something went wrong.";
    }

    return err.response?.data?.message || "Something went wrong.";
  };

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);

      const [recordsRes, booksRes, membersRes] = await Promise.all([
        api.get("/borrow-records"),
        api.get("/books"),
        api.get("/members"),
      ]);

      setRecords(recordsRes.data);
      setBooks(booksRes.data);
      setMembers(membersRes.data);
    } catch (err: any) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesStatus =
        status === "all" || record.status === status;

      const searchText = keyword.toLowerCase();

      const matchesKeyword =
        !searchText ||
        record.book?.title?.toLowerCase().includes(searchText) ||
        record.book?.author?.toLowerCase().includes(searchText) ||
        record.member?.name?.toLowerCase().includes(searchText) ||
        record.member?.student_id?.toLowerCase().includes(searchText) ||
        String(record.id).includes(searchText);

      return matchesStatus && matchesKeyword;
    });
  }, [records, keyword, status]);

  const borrowedCount = records.filter(
    (record) => record.status === "borrowed"
  ).length;

  const returnedCount = records.filter(
    (record) => record.status === "returned"
  ).length;

  const closeModal = () => {
    if (actionLoading) return;

    setModalType(null);
    setSelectedRecord(null);
    setError("");
  };

  // View
  const handleView = (record: BorrowRecord) => {
    setSelectedRecord(record);
    setModalType("view");
  };

  // Edit
  const handleEdit = (record: BorrowRecord) => {
    setSelectedRecord(record);
    setError("");
    setModalType("edit");
  };

  const handleUpdate = async (data: BorrowFormData) => {
    if (!selectedRecord) return;

    try {
      setActionLoading(true);
      setError("");
      setSuccess("");

      await api.put(`/borrow-records/${selectedRecord.id}`, {
        ...data,
        book_id: Number(data.book_id),
        member_id: Number(data.member_id),
      });

      setSuccess("Borrow record updated successfully.");
      setModalType(null);
      setSelectedRecord(null);

      await fetchData();
    } catch (err: any) {
      setError(getErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  };

  // Return
  const handleReturn = async (record: BorrowRecord) => {
    const confirmed = window.confirm(
      `Are you sure you want to return "${record.book.title}"?`
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);
      setError("");
      setSuccess("");

      await api.post(`/borrow-records/${record.id}/return`);

      setSuccess("Book returned successfully.");
      await fetchData();
    } catch (err: any) {
      setError(getErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  };

  // Delete
  const handleDelete = (record: BorrowRecord) => {
    setSelectedRecord(record);
    setError("");
    setModalType("delete");
  };

  const handleConfirmDelete = async () => {
    if (!selectedRecord) return;

    try {
      setActionLoading(true);
      setError("");
      setSuccess("");

      await api.delete(`/borrow-records/${selectedRecord.id}`);

      setSuccess("Borrow record deleted successfully.");
      setModalType(null);
      setSelectedRecord(null);

      await fetchData();
    } catch (err: any) {
      setError(getErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="space-y-6 p-6">
      <BorrowHistoryHeader
        total={records.length}
        borrowed={borrowedCount}
        returned={returnedCount}
      />

      {error && !modalType && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
          {success}
        </div>
      )}

      <BorrowHistoryFilters
        keyword={keyword}
        status={status}
        onKeywordChange={setKeyword}
        onStatusChange={setStatus}
        onReset={() => {
          setKeyword("");
          setStatus("all");
        }}
      />

      <BorrowHistoryTable
        records={filteredRecords}
        loading={loading || actionLoading}
        onView={handleView}
        onEdit={handleEdit}
        onReturn={handleReturn}
        onDelete={handleDelete}
      />

      {selectedRecord && modalType === "view" && (
        <BorrowDetailsModal
          record={selectedRecord}
          onClose={closeModal}
        />
      )}

      {selectedRecord && modalType === "edit" && (
        <BorrowEditModal
          record={selectedRecord}
          books={books}
          members={members}
          loading={actionLoading}
          error={error}
          onClose={closeModal}
          onSubmit={handleUpdate}
        />
      )}

      {selectedRecord && modalType === "delete" && (
        <DeleteBorrowModal
          record={selectedRecord}
          loading={actionLoading}
          error={error}
          onClose={closeModal}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  );
}
