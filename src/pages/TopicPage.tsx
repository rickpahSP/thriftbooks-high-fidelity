import { BookCover } from "../components/BookCover";
import { Header } from "../components/Header";
import type { AgeGroup, Book, BookTopic, View } from "../data/books";
import { childrenBestsellers } from "./ChildrenPage";

const childTopics: BookTopic[] = [
  "Animals",
  "Classics",
  "Fairy Tales",
  "Sci-Fi & Fantasy",
  "Humor",
];
const allBooksCategory = "All children's books";
const topicHeadings: Record<BookTopic, string> = {
  Animals: "Animal books",
  Classics: "Classic books",
  "Fairy Tales": "Fairy tale books",
  "Sci-Fi & Fantasy": "Sci-Fi & Fantasy books",
  Humor: "Humor books",
};
const ageGroupPattern = /^(0-2|3-5|6-8|9-12)(?: years)?$/;

function categoryHeading(category: string): string {
  const ageMatch = category.match(ageGroupPattern);
  if (ageMatch) return `Books for ages ${ageMatch[1]}`;
  if (category in topicHeadings) return topicHeadings[category as BookTopic];
  if (category === "All Topics" || category === allBooksCategory) {
    return allBooksCategory;
  }
  return `${category} books`;
}

function filterBooks(category: string): Book[] {
  if (category === "All Topics" || category === allBooksCategory) {
    return childrenBestsellers;
  }

  const ageMatch = category.match(ageGroupPattern);
  if (ageMatch) {
    const ageGroup = ageMatch[1] as AgeGroup;
    return childrenBestsellers.filter((book) =>
      book.ageGroups?.includes(ageGroup),
    );
  }

  if (childTopics.includes(category as BookTopic)) {
    const topic = category as BookTopic;
    return childrenBestsellers.filter((book) => book.topics?.includes(topic));
  }

  return [];
}

const childCategories = [...childTopics, allBooksCategory];

export default function TopicPage({
  onNavigate,
  category,
}: {
  onNavigate: (view: View, book?: Book, query?: string) => void;
  category: string;
}) {
  const selectedCategory =
    category === "All Topics"
      ? allBooksCategory
      : childCategories.includes(category)
        ? category
        : "";
  const matchingBooks = filterBooks(category);
  const heading = categoryHeading(category);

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
          <h1>{heading}</h1>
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
              Select a category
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
              {/* <span className="eyebrow">Reader favorites</span> */}
              <h2 id="topic-books-title">Reader favorites</h2>
            </div>
          </div>
          {matchingBooks.length > 0 ? (
            <div className="topic-book-grid">
              {matchingBooks.map((book) => (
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
          ) : (
            <p className="topic-empty-state">No books found yet</p>
          )}
        </section>
      </main>
    </>
  );
}
