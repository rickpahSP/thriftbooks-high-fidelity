import { useState } from "react";
import { BookCover } from "../components/BookCover";
import { Header, Icon } from "../components/Header";
import { books, type Book, type View } from "../data/books";

export default function OrderPage({ onNavigate }: { onNavigate: (view: View, book?: Book) => void }) {
  const [promo, setPromo] = useState("");
  const [applied, setApplied] = useState(false);
  const [reward, setReward] = useState(true);
  return (
    <>
      <Header onNavigate={onNavigate} showBack />
      <main className="order-page">
        <div className="page-heading order-heading">
          <div>
            <span className="eyebrow">Almost there</span>
            <h1>Order Details</h1>
            <p>2 items in your cart</p>
          </div>
        </div>
        <section className="cart-items">
          {books.slice(0, 2).map((book) => (
            <div key={book.title}>
              <BookCover book={book} />
              <p>
                <strong>{book.title}</strong>
                <span>
                  {book.condition} · {book.format}
                </span>
              </p>
              <b>{book.price}</b>
            </div>
          ))}
        </section>
        <section className="order-card promo-section">
          <h2>Promo code</h2>
          <div className="promo-form">
            <input
              aria-label="Promo code"
              value={promo}
              onChange={(event) => setPromo(event.target.value)}
              placeholder="Enter code"
            />
            <button onClick={() => setApplied(Boolean(promo))}>Apply</button>
          </div>
          {applied && (
            <p className="applied">
              <Icon name="check" size={16} /> Promo code applied
            </p>
          )}
        </section>
        <section className="order-card reward-redemption">
          <div>
            <span className="reward-icon">
              <Icon name="star" />
            </span>
            <p>
              <strong>Current Rewards</strong>
              <span>600 points available</span>
            </p>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={reward}
              onChange={(event) => setReward(event.target.checked)}
            />
            <span />
            <i>Redeem reward</i>
          </label>
        </section>
        <section className="order-card shipping">
          <div>
            <p>
              <strong>Shipping method</strong>
              <span>4–10 business days</span>
            </p>
            <b>$1.99</b>
          </div>
          <label>
            <select aria-label="Shipping method">
              <option>U.S. Standard</option>
            </select>
            <Icon name="chevron" />
          </label>
          <p>Allow up to 48 hours for processing. AK, HI, PR, and GU may take longer.</p>
        </section>
        <section className="summary">
          <h2>Order Summary</h2>
          <dl>
            <div>
              <dt>Items (2)</dt>
              <dd>$12.18</dd>
            </div>
            <div>
              <dt>Shipping · U.S. Standard</dt>
              <dd>$1.99</dd>
            </div>
            <div>
              <dt>Sales Tax</dt>
              <dd>Calculated at checkout</dd>
            </div>
            <div className="total">
              <dt>Estimated Total</dt>
              <dd>$14.17</dd>
            </div>
          </dl>
          <p>
            <Icon name="check" size={16} /> You’re saving $15.11 (68% off list price)
          </p>
        </section>
        <button className="checkout-button" onClick={() => onNavigate("success")}>
          Proceed to Checkout <span>→</span>
        </button>
        <p className="secure-note">Secure checkout · Satisfaction guaranteed</p>
      </main>
    </>
  );
}