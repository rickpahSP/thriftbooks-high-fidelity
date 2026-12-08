import { Header, Icon } from "../components/Header";
import type { Book, View } from "../data/books";
import type { OrderReceipt } from "../data/order";

export default function SuccessPage({
  onNavigate,
  receipt,
}: {
  onNavigate: (view: View, book?: Book) => void;
  receipt: OrderReceipt | null;
}) {
  const address = receipt?.address ?? {
    firstName: "Alex",
    lastName: "Reader",
    street: "123 Sample St.",
    city: "Portland",
    state: "Oregon",
    zip: "97201",
  };
  const itemCount = receipt?.itemCount ?? 2;
  const subtotal = receipt?.subtotal ?? 12.18;
  const shipping = receipt?.shipping ?? 0;
  const shippingMethod = receipt?.shippingMethod ?? "U.S. Standard";
  const total = receipt?.total ?? 12.18;
  const paymentMethod = receipt?.paymentMethod ?? "Credit / debit card";
  const money = (amount: number) => `$${amount.toFixed(2)}`;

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
            Your order has been placed. A confirmation email was sent.
          </p>
          <strong className="success-order-number">Order #TB-ORD-001</strong>
        </section>
        <section className="delivery-card success-delivery">
          <h2>Delivery details</h2>
          <p>
            {address.firstName} {address.lastName}
            <br />
            {address.street}
            <br />
            {address.city}, {address.state} {address.zip}
            <br />
            U.S.A.
          </p>
          <strong>
            Shipping {shippingMethod} · {shipping === 0 ? "FREE" : money(shipping)}
          </strong>
          <p>Payment method: {paymentMethod}</p>
        </section>
        <section className="summary success-summary">
          <h2>Order Summary</h2>
          <dl>
            <div>
              <dt>Items ({itemCount})</dt>
              <dd>{money(subtotal)}</dd>
            </div>
            <div>
              <dt>Shipping {shippingMethod}</dt>
              <dd>{shipping === 0 ? "FREE" : money(shipping)}</dd>
            </div>
            <div>
              <dt>Sales Tax</dt>
              <dd>$0.00</dd>
            </div>
            <div className="total">
              <dt>Total (USD)</dt>
              <dd>{money(total)}</dd>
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
