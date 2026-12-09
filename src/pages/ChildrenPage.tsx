import { BookCover } from "../components/BookCover";
import { Header } from "../components/Header";
import type { Book, View } from "../data/books";

export const childrenBestsellers: Book[] = [
  {
    title: "Charlotte's Web",
    author: "E. B. White",
    isbn: "9780064400558",
    price: "$4.19",
    list: "$8.99",
    format: "Paperback",
    condition: "Good",
    cover: "https://covers.openlibrary.org/b/isbn/9780064400558-L.jpg",
    ageGroups: ["6-8", "9-12"],
    topics: ["Animals", "Classics"],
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
    ageGroups: ["6-8", "9-12"],
    topics: ["Classics", "Humor"],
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
    ageGroups: ["0-2", "3-5"],
    topics: ["Animals", "Classics"],
  },
  {
    title: "Goodnight Moon",
    author: "Margaret Wise Brown",
    isbn: "9780060775858",
    price: "$4.39",
    list: "$9.99",
    format: "Board Book",
    condition: "Very Good",
    cover: "https://covers.openlibrary.org/b/isbn/9780060775858-L.jpg",
    ageGroups: ["0-2", "3-5"],
    topics: ["Classics"],
  },
  {
    title: "Brown Bear, Brown Bear, What Do You See?",
    author: "Bill Martin Jr.",
    isbn: "9780805047905",
    price: "$4.79",
    list: "$10.99",
    format: "Board Book",
    condition: "Good",
    cover: "https://covers.openlibrary.org/b/isbn/9780805047905-L.jpg",
    ageGroups: ["0-2", "3-5"],
    topics: ["Animals", "Classics"],
  },
  {
    title: "The Very Busy Spider",
    author: "Eric Carle",
    isbn: "9780399211660",
    price: "$4.29",
    list: "$9.99",
    format: "Board Book",
    condition: "Very Good",
    cover: "https://covers.openlibrary.org/b/isbn/9780399211660-L.jpg",
    ageGroups: ["3-5", "6-8"],
    topics: ["Animals", "Classics"],
  },
  {
    title: "The Gruffalo",
    author: "Julia Donaldson",
    isbn: "9780142403877",
    price: "$4.59",
    list: "$8.99",
    format: "Paperback",
    condition: "Good",
    cover: "https://covers.openlibrary.org/b/isbn/9780142403877-L.jpg",
    ageGroups: ["3-5", "6-8"],
    topics: ["Animals", "Fairy Tales", "Humor"],
  },
  {
    title: "Where the Wild Things Are",
    author: "Maurice Sendak",
    isbn: "9780064431781",
    price: "$4.99",
    list: "$9.99",
    format: "Paperback",
    condition: "Very Good",
    cover: "https://covers.openlibrary.org/b/isbn/9780064431781-L.jpg",
    ageGroups: ["3-5", "6-8"],
    topics: ["Classics", "Fairy Tales"],
  },
  {
    title: "The Magic Tree House: Dinosaurs Before Dark",
    author: "Mary Pope Osborne",
    isbn: "9780679824114",
    price: "$3.99",
    list: "$7.99",
    format: "Paperback",
    condition: "Good",
    cover: "https://covers.openlibrary.org/b/isbn/9780679824114-L.jpg",
    ageGroups: ["6-8"],
    topics: ["Sci-Fi & Fantasy", "Animals"],
  },
  {
    title: "The Paper Bag Princess",
    author: "Robert Munsch",
    isbn: "9780920236161",
    price: "$4.19",
    list: "$8.99",
    format: "Paperback",
    condition: "Good",
    cover: "https://covers.openlibrary.org/b/isbn/9780920236161-L.jpg",
    ageGroups: ["6-8", "9-12"],
    topics: ["Fairy Tales", "Humor"],
  },
  {
    title: "Cinderella",
    author: "Marcia Brown",
    isbn: "9780689814746",
    price: "$4.49",
    list: "$9.99",
    format: "Paperback",
    condition: "Very Good",
    cover: "https://covers.openlibrary.org/b/isbn/9780689814746-L.jpg",
    ageGroups: ["6-8", "9-12"],
    topics: ["Fairy Tales", "Classics"],
  },
  {
    title: "The Snow Queen",
    author: "Hans Christian Andersen",
    isbn: "9780698114076",
    price: "$4.79",
    list: "$9.99",
    format: "Paperback",
    condition: "Good",
    cover: "https://covers.openlibrary.org/b/isbn/9780698114076-L.jpg",
    ageGroups: ["9-12"],
    topics: ["Fairy Tales", "Classics", "Sci-Fi & Fantasy"],
  },
  {
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J. K. Rowling",
    isbn: "9780590353427",
    price: "$4.49",
    list: "$9.99",
    format: "Paperback",
    condition: "Good",
    cover: "https://covers.openlibrary.org/b/isbn/9780590353427-L.jpg",
    ageGroups: ["9-12"],
    topics: ["Classics", "Sci-Fi & Fantasy"],
  },
  {
    title: "Percy Jackson and the Lightning Thief",
    author: "Rick Riordan",
    isbn: "9780786838653",
    price: "$5.29",
    list: "$9.99",
    format: "Paperback",
    condition: "Very Good",
    cover: "https://covers.openlibrary.org/b/isbn/9780786838653-L.jpg",
    ageGroups: ["9-12"],
    topics: ["Sci-Fi & Fantasy", "Classics"],
  },
  {
    title: "Diary of a Wimpy Kid",
    author: "Jeff Kinney",
    isbn: "9781419741852",
    price: "$5.49",
    list: "$9.99",
    format: "Paperback",
    condition: "Good",
    cover: "https://covers.openlibrary.org/b/isbn/9781419741852-L.jpg",
    ageGroups: ["9-12"],
    topics: ["Humor", "Classics"],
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
  function browseCategory(category: string) {
    onNavigate("topic", undefined, category);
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
                onClick={() => browseCategory(`${age} years`)}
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
                onClick={() => browseCategory(topic)}
              >
                {topic}
              </button>
            ))}
            <button
              type="button"
              className="all-topics-button"
              onClick={() => browseCategory("All Topics")}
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
              onClick={() => browseCategory("All children's books")}
            >
              See all <span>→</span>
            </button>
          </div>
          <div className="book-row">
            {childrenBestsellers.map((book) => (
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
