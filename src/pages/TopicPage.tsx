import { BookCover } from "../components/BookCover";
import { Header } from "../components/Header";
import type { Book, View } from "../data/books";
import { childrenBestsellers } from "./ChildrenPage";

const childCategories = [
  "0-2 years",
  "3-5 years",
  "6-8 years",
  "9-12 years",
  "Animals",
  "Classics",
  "Fairy Tales",
  "Sci-Fi & Fantasy",
  "Humor",
];

export default function TopicPage({
  onNavigate,
  category,
}: {
  onNavigate: (view: View, book?: Book, query?: string) => void;
  category: string;
}) {
  const selectedCategory = childCategories.includes(category) ? category : "";

  return (
    <>
      <Header onNavigate={onNavigate} showBack backView="children" />
      <main className="topic-page">
        <nav className="category-breadcrumb" aria-label="Breadcrumb">
          <button type="button" onClick={() => onNavigate("home")}>
            Home
          </button>
          <span aria-hidden="true">›</span>
          <button type="button" onClick={() => onNavigate("children")}>
            Children's Books
          </button>
          <span aria-hidden="true">›</span>
          <span aria-current="page">{category}</span>
        </nav>

        <header className="children-heading">
          <span className="eyebrow">Explore children's books</span>
          <h1>{category}</h1>
          <p>
            Find well-loved books for curious readers and every growing
            imagination.
          </p>
        </header>

        <div className="topic-browser">
          <label htmlFor="browse-child-categories">Browse Categories</label>
          <select
            id="browse-child-categories"
            value={selectedCategory}
            onChange={(event) =>
              onNavigate("topic", undefined, event.target.value)
            }
          >
            <option value="" disabled>
              Select a children's category
            </option>
            {childCategories.map((childCategory) => (
              <option key={childCategory} value={childCategory}>
                {childCategory}
              </option>
            ))}
          </select>
        </div>

        <section aria-labelledby="topic-books-title">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Reader favorites</span>
              <h2 id="topic-books-title">Books for {category}</h2>
            </div>
          </div>
          <div className="topic-book-grid">
            {childrenBestsellers.map((book) => (
              <button
                key={book.isbn}
                type="button"
                className="book-tile"
                onClick={() => onNavigate("product", book)}
              >
                <div className="cover-wrap">
                  <BookCover book={book} />
                  <span>{book.condition}</span>
                </div>
                <h3>{book.title}</h3>
                <p>{book.author}</p>
                <strong>{book.price}</strong>
              </button>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
