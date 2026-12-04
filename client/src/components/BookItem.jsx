import { useState } from "react";

const BookItem = ({ book, onDelete }) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (isDeleting) return;
    setIsDeleting(true);
    try {
      await onDelete(book.id);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <li className="flex items-center gap-2 bg-white border-2 border-blue-400 hover:border-blue-600 rounded px-3 py-1.5 shadow-sm transition-colors">
      <span className="font-medium">{book.title}</span>
      {book.author && (
        <span className="text-xs text-gray-500">{book.author}</span>
      )}
      {book.release_year && (
        <span className="text-xs text-gray-500">
          Published {book.release_year}
        </span>
      )}
      <button
        type="button"
        onClick={handleDelete}
        disabled={isDeleting}
        className="ml-auto rounded px-1.5 py-0.5 text-red-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:text-red-200 disabled:hover:bg-transparent disabled:hover:text-red-200"
        aria-label="Delete book"
      >
        &times;
      </button>
    </li>
  );
};

export default BookItem;
