export type View = "home" | "rewards" | "wishlist" | "order" | "success" | "search";

export interface Book {
  title: string;
  longTitle?: string;
  author: string;
  isbn: string;
  price: string;
  list: string;
  format: string;
  condition: string;
  cover: string;
  genre?: string;
  outOfStock?: boolean;
}

export const books: Book[] = [
  {
    title: "A Feast for Crows",
    author: "George R.R. Martin",
    isbn: "0553582038",
    price: "$6.89",
    list: "$9.99",
    format: "Paperback",
    condition: "Good",
    genre: "Fantasy",
    cover: "https://covers.openlibrary.org/b/isbn/0553582038-L.jpg",
  },
  {
    title: "A Storm of Swords",
    longTitle: "A Storm of Swords (A Song of Ice and Fire, Book 3)",
    author: "George R.R. Martin",
    isbn: "055357342X",
    price: "$5.29",
    list: "$9.99",
    format: "Mass Market Paperback",
    condition: "Very Good",
    genre: "Fantasy",
    cover: "https://covers.openlibrary.org/b/isbn/055357342X-L.jpg",
  },
  {
    title: "The Midnight Library",
    author: "Matt Haig",
    isbn: "0525559493",
    price: "$7.49",
    list: "$18.00",
    format: "Hardcover",
    condition: "Like New",
    genre: "Contemporary Fiction",
    cover: "https://covers.openlibrary.org/b/isbn/0525559493-L.jpg",
  },
  {
    title: "Tomorrow, and Tomorrow, and Tomorrow",
    author: "Gabrielle Zevin",
    isbn: "0593321200",
    price: "$8.99",
    list: "$18.00",
    format: "Paperback",
    condition: "Very Good",
    genre: "Contemporary Fiction",
    cover: "https://covers.openlibrary.org/b/isbn/0593321200-L.jpg",
  },
];