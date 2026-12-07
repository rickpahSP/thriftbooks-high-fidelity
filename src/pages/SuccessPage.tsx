import { Header, Icon } from "../components/Header";
import type { Book, View } from "../data/books";

export default function SuccessPage({ onNavigate }: { onNavigate: (view: View, book?: Book) => void }) {
  return (
    <>
      <Header onNavigate={onNavigate} />
      <main className="success-page">
        <section className="success-hero">
          <span className="success-mark">
            <Icon name="check" size={42} />
          </span>
          <span className="eyebrow">Order confirmed</span>
          <h1>
            Your next great read
            <br />
            is on its way.
          </h1>
          <p>
            Thank you for your order. We’ll send shipping updates as soon as your books leave our
            shelves.
          </p>
        </section>
        <section className="confirmation-card">
          <div>
            <span>Confirmation number</span>
            <strong>TB-10482</strong>
          </div>
          <div>
            <span>Estimated delivery</span>
            <strong>May 18–22</strong>
          </div>
          <div>
            <span>Shipping method</span>
            <strong>U.S. Standard</strong>
          </div>
          <div className="confirmation-total">
            <span>Total paid</span>
            <strong>$14.17</strong>
          </div>
        </section>
        <section className="delivery-card">
          <span className="eyebrow">Shipping to</span>
          <h2>Delivery details</h2>
          <p>
            <strong>Reader Name</strong>
            <br />
            123 Book Street
            <br />
            Portland, OR 97205
          </p>
        </section>
        <div className="success-actions">
          <button className="checkout-button" onClick={() => onNavigate("home")}>
            Continue Shopping <span>→</span>
          </button>
          <button className="outline-button" onClick={() => onNavigate("home")}>
            Back to Home
          </button>
        </div>
      </main>
    </>
  );
}