
"use client";

import { useCallback, useEffect, useState } from "react";
import api from "@/lib/api";

import type {
  BorrowBook,
  BorrowMember,
  BorrowRecord,
  BorrowFormData,
} from "@/types/borrow";

import BorrowHeader from "@/components/Borrow/BorrowHeader";
import BorrowForm from "@/components/Borrow/BorrowForm";
import BorrowTable from "@/components/Borrow/BorrowTable";
import BorrowDetailsModal from "@/components/Borrow/BorrowDetailsModal";
import BorrowEditModal from "@/components/Borrow/BorrowEditModal";
import DeleteBorrowModal from "@/components/Borrow/DeleteBorrowModal";

type ModalType = "view" | "edit" | "delete" | null;

export default function BorrowPage() {
  const [books, setBooks] = useState<BorrowBook[]>([]);
  const [members, setMembers] = useState<BorrowMember[]>([]);
  const [records, setRecords] = useState<BorrowRecord[]>([]);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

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

      const [booksResponse, membersResponse, recordsResponse] =
        await Promise.all([
          api.get("/books"),
          api.get("/members"),
          api.get("/borrow-records"),
        ]);

      setBooks(booksResponse.data);
      setMembers(membersResponse.data);
      setRecords(recordsResponse.data);
    } catch (err: any) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const closeModal = () => {
    if (actionLoading) return;

    setModalType(null);
    setSelectedRecord(null);
    setError("");
  };

  // Issue a book
  const handleIssueBook = async (data: BorrowFormData) => {
    try {
      setError("");
      setSuccess("");

      await api.post("/borrow-records", {
        ...data,
        book_id: Number(data.book_id),
        member_id: Number(data.member_id),
      });

      setSuccess("Book issued successfully.");
      await fetchData();
    } catch (err: any) {
      setError(getErrorMessage(err));
    }
  };

  // View record
  const handleView = (record: BorrowRecord) => {
    setSelectedRecord(record);
    setModalType("view");
  };

  // Open edit modal
  const handleEdit = (record: BorrowRecord) => {
    setSelectedRecord(record);
    setError("");
    setModalType("edit");
  };

  // Update record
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

  // Open delete modal
  const handleDelete = (record: BorrowRecord) => {
    setSelectedRecord(record);
    setError("");
    setModalType("delete");
  };

  // Delete record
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

  // Return book
  const handleReturn = async (record: BorrowRecord) => {
    const confirmed = window.confirm(
      `Are you sure you want to return "${record.book.title}"?`
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await api.post(`/borrow-records/${record.id}/return`);

      setSuccess("Book returned successfully.");
      await fetchData();
    } catch (err: any) {
      setError(getErrorMessage(err));
    }
  };

  const activeBorrows = records.filter(
    (record) => record.status === "borrowed"
  ).length;

  return (
    <div className="space-y-6 p-6">
      <BorrowHeader
        totalRecords={records.length}
        activeBorrows={activeBorrows}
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

      <BorrowForm
        books={books}
        members={members}
        loading={loading}
        onSubmit={handleIssueBook}
      />

      <BorrowTable
        records={records}
        loading={loading}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onReturn={handleReturn}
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
