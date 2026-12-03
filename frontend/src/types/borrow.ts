
export interface BorrowBook {
  id: number;
  title: string;
  author: string;
  isbn: string;
  quantity: number;
}

export interface BorrowMember {
  id: number;
  name: string;
  student_id: string;
  phone: string;
}

export interface BorrowRecord {
  id: number;
  book_id: number;
  member_id: number;
  issue_date: string;
  due_date: string;
  return_date: string | null;
  status: "borrowed" | "returned";
  book: BorrowBook;
  member: BorrowMember;
}

export interface BorrowFormData {
  book_id: string;
  member_id: string;
  issue_date: string;
  due_date: string;
}

