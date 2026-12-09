export type View =
  | "home"
  | "children"
  | "topic"
  | "category"
  | "search"
  | "product"
  | "collectibles"
  | "editions"
  | "rewards"
  | "benefits"
  | "wishlist"
  | "order"
  | "success";

export type AgeGroup = "0-2" | "3-5" | "6-8" | "9-12";
export type BookTopic =
  | "Animals"
  | "Classics"
  | "Fairy Tales"
  | "Sci-Fi & Fantasy"
  | "Humor";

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
  ageGroups?: AgeGroup[];
  topics?: BookTopic[];
}

export const primaryBook: Book = {
  title: "Harry Potter and the Sorcerer's Stone",
  longTitle: "Harry Potter and the Sorcerer's Stone (Book #1 in the Harry Potter Series)",
  author: "J. K. Rowling",
  isbn: "9780590353427",
  price: "$4.49",
  list: "$9.99",
  format: "Paperback",
  condition: "Good",
  cover: "https://covers.openlibrary.org/b/isbn/9780590353427-L.jpg",
};

export const books: Book[] = [
  primaryBook,
  {
    title: "Harry Potter and the Sorcerer's Stone",
    longTitle: "Harry Potter and the Sorcerer's Stone (MinaLima Illustrated Edition)",
    author: "J. K. Rowling",
    isbn: "9781338596700",
    price: "$17.49",
    list: "$9.99",
    format: "Hardcover",
    condition: "Very Good",
    cover: "https://covers.openlibrary.org/b/isbn/9781338596700-L.jpg",
  },
  {
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J. K. Rowling",
    isbn: "9780439139601",
    price: "$5.89",
    list: "$10.99",
    format: "Mass Market Paperback",
    condition: "Good",
    cover: "https://covers.openlibrary.org/b/isbn/9780439139601-L.jpg",
  },
  {
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J. K. Rowling",
    isbn: "9780590353403",
    price: "$36.49",
    list: "$89.00",
    format: "Library Binding",
    condition: "Very Good",
    cover: "https://covers.openlibrary.org/b/isbn/9780590353403-L.jpg",
  },
  {
    title: "The Midnight Library",
    author: "Matt Haig",
    isbn: "0525559493",
    price: "$7.49",
    list: "$18.00",
    format: "Hardcover",
    condition: "Like New",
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
    cover: "https://covers.openlibrary.org/b/isbn/0593321200-L.jpg",
  },
];