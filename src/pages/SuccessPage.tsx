import { Header, Icon } from "../components/Header";
import type { Book, View } from "../data/books";

export default function SuccessPage({ onNavigate }: { onNavigate: (view: View, book?: Book) => void }) {
  return (
    <>
      <Header onNavigate={onNavigate} />
      <main className="success-page checkout-success">
        <section className="success-confirmation">
          <p className="success-status">
            <Icon name="check" size={17} /> Order confirmed
          </p>
          <h1>Thanks for your order!</h1>
          <p className="success-message">
            Your demo order has been placed. No charge was made and no email was sent.
          </p>
          <strong className="success-order-number">Sample order #TB-DEMO-001</strong>
        </section>
        <section className="delivery-card success-delivery">
          <h2>Delivery details</h2>
          <p>
            Alex Reader
            <br />
            123 Sample St.
            <br />
            Portland, OR 97201
            <br />
            U.S.A.
          </p>
          <strong>Shipping U.S. Standard</strong>
        </section>
        <section className="summary success-summary">
          <h2>Order Summary</h2>
          <dl>
            <div>
              <dt>Items (2)</dt>
              <dd>$12.18</dd>
            </div>
            <div>
              <dt>Shipping U.S. Standard</dt>
              <dd>FREE</dd>
            </div>
            <div>
              <dt>Sales Tax</dt>
              <dd>$0.00</dd>
            </div>
            <div className="total">
              <dt>Total (USD)</dt>
              <dd>$12.18</dd>
            </div>
          </dl>
        </section>
        <button className="checkout-button" onClick={() => onNavigate("home")}>
          Back to Shopping
        </button>
      </main>
    </>
  );
}
