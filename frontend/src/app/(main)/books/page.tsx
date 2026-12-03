
"use client";

import { useCallback, useEffect, useState } from "react";
import axios from "axios";

import api from "@/lib/api";
import { Book } from "@/types/book";

import BooksHeader from "@/components/Books/BooksHeader";
import BookSearch from "@/components/Books/BookSearch";
import BooksTable from "@/components/Books/BooksTable";
import BookModal from "@/components/Books/BookModal";
import BookDetailsModal from "@/components/Books/BookDetailsModal";
import DeleteBookModal from "@/components/Books/DeleteBookModal";


export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchType, setSearchType] = useState("title");
  const [keyword, setKeyword] = useState("");

  const [showAddModal, setShowAddModal] = useState(false);
const [selectedBook, setSelectedBook] = useState<Book | null>(null);

const [modalType, setModalType] = useState<
  "add" | "edit" | "view" | "delete" | null
>(null);

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get<Book[]>("/books");
      setBooks(response.data);
    } catch (err: unknown) {
      console.error("Fetch books error:", err);

      setError(
        axios.isAxiosError(err)
          ? err.response?.data?.message || "Failed to load books."
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handleSearch = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!keyword.trim()) {
      fetchBooks();
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await api.get<Book[]>("/books/search", {
        params: {
          type: searchType,
          keyword: keyword.trim(),
        },
      });

      setBooks(response.data);
    } catch (err: unknown) {
      console.error("Book search error:", err);

      setError(
        axios.isAxiosError(err)
          ? err.response?.data?.message || "Book search failed."
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setKeyword("");
    setSearchType("title");
    fetchBooks();
  };

  // Add, View, Edit and Delete handlers will be connected
  // when their respective components are created.

  return (
    <div className="space-y-6">
      <BooksHeader
       onAddBook={() =>  {
    setSelectedBook(null);
    setModalType("add");
  }}
      />

      <BookSearch
        searchType={searchType}
        keyword={keyword}
        onSearchTypeChange={setSearchType}
        onKeywordChange={setKeyword}
        onSearch={handleSearch}
        onReset={handleReset}
      />

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <BooksTable
        books={books}
        loading={loading}
        onView={(book) => {
          setSelectedBook(book);
    setModalType("view");
        }}
        onEdit={(book) => {
          setSelectedBook(book);
    setModalType("edit");
        }}
        onDelete={(book) => {
          setSelectedBook(book);
    setModalType("delete");
        }}
      />

      {showAddModal && (
  <BookModal
    onClose={() => setShowAddModal(false)}
    onSuccess={fetchBooks}
  />
)}
   

{modalType === "add" && (
  <BookModal
    key="new"
    onClose={() => setModalType(null)}
    onSuccess={fetchBooks}
  />
)}

{modalType === "edit" && selectedBook && (
  <BookModal
    key={selectedBook.id}
    book={selectedBook}
    onClose={() => setModalType(null)}
    onSuccess={fetchBooks}
  />
)}

{modalType === "view" && selectedBook && (
  <BookDetailsModal
    book={selectedBook}
    onClose={() => setModalType(null)}
  />
)}

{modalType === "delete" && selectedBook && (
  <DeleteBookModal
    book={selectedBook}
    onClose={() => setModalType(null)}
    onSuccess={fetchBooks}
  />
)}

    </div>
  );
}
