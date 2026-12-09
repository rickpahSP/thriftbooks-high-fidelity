import { BookCover } from "../components/BookCover";
import { Header } from "../components/Header";
import type { Book, View } from "../data/books";

const bestsellers: Book[] = [
  {
    title: "Charlotte's Web",
    author: "E. B. White",
    isbn: "9780064400558",
    price: "$4.19",
    list: "$8.99",
    format: "Paperback",
    condition: "Good",
    cover: "https://covers.openlibrary.org/b/isbn/9780064400558-L.jpg",
  },
  {
    title: "Matilda",
    author: "Roald Dahl",
    isbn: "9780142410370",
    price: "$4.49",
    list: "$8.99",
    format: "Paperback",
    condition: "Very Good",
    cover: "https://covers.openlibrary.org/b/isbn/9780142410370-L.jpg",
  },
  {
    title: "The Very Hungry Caterpillar",
    author: "Eric Carle",
    isbn: "9780399226908",
    price: "$5.29",
    list: "$10.99",
    format: "Board Book",
    condition: "Good",
    cover: "https://covers.openlibrary.org/b/isbn/9780399226908-L.jpg",
  },
];

const ages = ["0-2", "3-5", "6-8", "9-12"];
const topics = [
  "Animals",
  "Classics",
  "Fairy Tales",
  "Sci-Fi & Fantasy",
  "Humor",
];

export default function ChildrenPage({
  onNavigate,
}: {
  onNavigate: (view: View, book?: Book, query?: string) => void;
}) {
  function searchFor(query: string) {
    onNavigate("search", undefined, query);
  }

  return (
    <>
      <Header onNavigate={onNavigate} showBack />
      <main className="children-page">
        <nav className="category-breadcrumb" aria-label="Breadcrumb">
          <button type="button" onClick={() => onNavigate("home")}>
            Home
          </button>
          <span aria-hidden="true">›</span>
          <span aria-current="page">Children's Books</span>
        </nav>

        <header className="children-heading">
          <span className="eyebrow">Big stories for growing readers</span>
          <h1>Children's Books</h1>
          <p>Find a new favorite for every age, stage, and imagination.</p>
        </header>

        <section
          className="children-category-section"
          aria-labelledby="shop-by-age"
        >
          <div className="category-section-heading">
            <h2 id="shop-by-age">Shop by Age</h2>
          </div>
          <div className="category-button-grid age-button-grid">
            {ages.map((age) => (
              <button
                key={age}
                type="button"
                onClick={() => searchFor(`${age} years children's books`)}
              >
                <strong>{age}</strong>
                <span>years</span>
              </button>
            ))}
          </div>
        </section>

        <section
          className="children-category-section"
          aria-labelledby="shop-by-topic"
        >
          <div className="category-section-heading">
            <h2 id="shop-by-topic">Shop by Topic</h2>
          </div>
          <div className="category-button-grid topic-button-grid">
            {topics.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => searchFor(`${topic} children's books`)}
              >
                {topic}
              </button>
            ))}
            <button
              type="button"
              className="all-topics-button"
              onClick={() => searchFor("children's books")}
            >
              See all topics <span aria-hidden="true">→</span>
            </button>
          </div>
        </section>

        <section
          className="children-bestsellers"
          aria-labelledby="children-bestsellers-title"
        >
          <div className="section-heading">
            <div>
              <span className="eyebrow">Loved by young readers</span>
              <h2 id="children-bestsellers-title">Children's bestsellers</h2>
            </div>
            <button
              type="button"
              onClick={() => searchFor("children's books bestsellers")}
            >
              See all <span>→</span>
            </button>
          </div>
          <div className="book-row">
            {bestsellers.map((book) => (
              <button
                key={book.isbn}
                type="button"
                onClick={() => onNavigate("product", book)}
                className="book-tile"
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
