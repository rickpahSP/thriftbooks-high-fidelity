import { Header, Icon } from "../components/Header";
import type { Book, View } from "../data/books";
import type { CheckoutAddress, OrderReceipt } from "../data/order";

function AddressDetails({ address }: { address: CheckoutAddress }) {
  return (
    <p className="success-address-details">
      {address.firstName} {address.lastName}
      {address.business && (
        <>
          <br />
          {address.business}
        </>
      )}
      <br />
      {address.street}
      {address.apt && (
        <>
          <br />
          {address.apt}
        </>
      )}
      <br />
      {address.city}, {address.state} {address.zip}
      <br />
      U.S.A.
      {address.phone && (
        <>
          <br />
          {address.phone}
        </>
      )}
    </p>
  );
}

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
    business: "",
    street: "123 Sample St.",
    apt: "",
    city: "Portland",
    state: "Oregon",
    zip: "97201",
    phone: "",
  };
  const billingAddress = receipt?.billingAddress;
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
          <h2>Shipping Address</h2>
          <AddressDetails address={address} />
          {billingAddress && (
            <div className="success-billing-address">
              <h3>Billing Address</h3>
              <AddressDetails address={billingAddress} />
            </div>
          )}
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
