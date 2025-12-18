// import types

import { useParams } from "react-router-dom";
// import { getBooksForCategory } from "../data";
import "./CategoryBookList.css";
import CategoryBookListItem from "./CategoryBookLIstItem";
import { BookItem } from "../types";
import { useEffect, useState } from "react";
import axios from "axios";
import { apiUrl } from "../utils";

export default function CategoryBookList() {
  const { categoryName } = useParams();
  const [books, setBooks] = useState<BookItem[]>([]);

  console.log("category name inside book list component");
  console.log(categoryName);

  useEffect(() => {
    axios
      .get(`${apiUrl}/categories/name/${categoryName}/books/`)
      .then((res) => setBooks(res.data))
      .catch(console.error);
  }, [categoryName]);

  // const formattedCategoryName = categoryName ? categoryName.charAt(0).toUpperCase() + categoryName.slice(1) : "";
  // const bookList: BookItem[] = getBooksForCategory(formattedCategoryName);
  console.log("book list inside book list component");
  console.log(books);

  const bookBoxList = books.map((myBook) => (
    <li key={myBook.bookId}>
      <CategoryBookListItem book={myBook} />
    </li>
  ));
  return <ul>{bookBoxList}</ul>;
}
