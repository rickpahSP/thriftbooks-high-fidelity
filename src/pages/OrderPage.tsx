import { useState } from "react";
import { BookCover } from "../components/BookCover";
import { Header, Icon } from "../components/Header";
import { useCart } from "../context/CartContext";
import type { Book, View } from "../data/books";
import {
  checkoutConditions,
  checkoutConditionPrices,
  checkoutFormats,
  checkoutFormatPrices,
  type CheckoutAddress,
  type OrderReceipt,
} from "../data/order";

type CheckoutStep = 0 | 1 | 2 | 3 | 4;
type ShippingMethod = "U.S. Standard" | "Expedited" | "Express";
type PaymentMethod = "Credit / debit card" | "PayPal" | "G Pay" | "Venmo";
type AddressField = keyof CheckoutAddress;
type BillingAddressErrorField = `billing${Capitalize<AddressField>}`;
type ErrorField =
  | "email"
  | "password"
  | "cardNumber"
  | "cardCvv"
  | "cardExpiration"
  | AddressField
  | BillingAddressErrorField;
type AddressSelection = "saved" | "new";

const addressFields: AddressField[] = [
  "firstName",
  "lastName",
  "business",
  "street",
  "apt",
  "city",
  "state",
  "zip",
  "phone",
];
const requiredAddressFields: Array<[AddressField, string]> = [
  ["firstName", "First name"],
  ["lastName", "Last name"],
  ["street", "Street address"],
  ["city", "City"],
  ["state", "State"],
  ["zip", "ZIP code"],
];

const shippingPrices: Record<ShippingMethod, number> = {
  "U.S. Standard": 0,
  Expedited: 7.99,
  Express: 14.99,
};

const stepNames = ["Identify", "Shipping", "Payment", "Review"];
const conditionOptions = checkoutConditions;
const formatOptions = checkoutFormats;
const savedAddress: CheckoutAddress = {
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
const emptyAddress: CheckoutAddress = {
  firstName: "",
  lastName: "",
  business: "",
  street: "",
  apt: "",
  city: "",
  state: "",
  zip: "",
  phone: "",
};

function addressesMatch(first: CheckoutAddress, second: CheckoutAddress) {
  return addressFields.every((field) => first[field].trim() === second[field].trim());
}

const sampleLogin = {
  email: "reader@example.com",
  password: "demo1234",
};

const sampleCard = {
  number: "4242 4242 4242 4242",
  cvv: "123",
  expiration: "12/30",
};

function OrderSummary({
  subtotal,
  shipping,
  shippingMethod,
  total,
  itemCount,
}: {
  subtotal: number;
  shipping: number;
  shippingMethod: ShippingMethod;
  total: number;
  itemCount: number;
}) {
  const money = (amount: number) => `$${amount.toFixed(2)}`;

  return (
    <section className="summary checkout-summary">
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
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <span id={id} className="field-error" role="alert">
      {message}
    </span>
  );
}

function getBillingAddressErrorField(field: AddressField): BillingAddressErrorField {
  return `billing${field.charAt(0).toUpperCase()}${field.slice(1)}` as BillingAddressErrorField;
}

function AddressFields({
  address,
  onChange,
  fieldErrors,
  fieldPrefix,
  required,
}: {
  address: CheckoutAddress;
  onChange: (field: AddressField, value: string) => void;
  fieldErrors: Partial<Record<ErrorField, string>>;
  fieldPrefix: "shipping" | "billing";
  required: boolean;
}) {
  function getError(field: AddressField) {
    const errorField = fieldPrefix === "billing" ? getBillingAddressErrorField(field) : field;
    return {
      id: `${fieldPrefix}-${field}-error`,
      message: fieldErrors[errorField],
    };
  }

  const firstNameError = getError("firstName");
  const lastNameError = getError("lastName");
  const streetError = getError("street");
  const cityError = getError("city");
  const stateError = getError("state");
  const zipError = getError("zip");

  return (
    <>
      <label>
        Country
        <select defaultValue="U.S.A.">
          <option>U.S.A.</option>
          <option>Canada</option>
        </select>
      </label>
      <div className="form-grid">
        <label>
          First Name
          <input
            value={address.firstName}
            onChange={(event) => onChange("firstName", event.target.value)}
            placeholder="John"
            required={required}
            aria-invalid={Boolean(firstNameError.message)}
            aria-describedby={firstNameError.message ? firstNameError.id : undefined}
          />
          <FieldError id={firstNameError.id} message={firstNameError.message} />
        </label>
        <label>
          Last Name
          <input
            value={address.lastName}
            onChange={(event) => onChange("lastName", event.target.value)}
            placeholder="Doe"
            required={required}
            aria-invalid={Boolean(lastNameError.message)}
            aria-describedby={lastNameError.message ? lastNameError.id : undefined}
          />
          <FieldError id={lastNameError.id} message={lastNameError.message} />
        </label>
      </div>
      <label>
        Business or Organization (optional)
        <input
          value={address.business}
          onChange={(event) => onChange("business", event.target.value)}
          placeholder="Jane Inc."
        />
      </label>
      <label>
        Address or PO Box
        <input
          value={address.street}
          onChange={(event) => onChange("street", event.target.value)}
          placeholder="Street address or PO Box"
          required={required}
          aria-invalid={Boolean(streetError.message)}
          aria-describedby={streetError.message ? streetError.id : undefined}
        />
        <FieldError id={streetError.id} message={streetError.message} />
      </label>
      <label>
        Apt #, Suite, Floor (optional)
        <input
          value={address.apt}
          onChange={(event) => onChange("apt", event.target.value)}
          placeholder="Apt, suite, or floor"
        />
      </label>
      <label>
        City
        <input
          value={address.city}
          onChange={(event) => onChange("city", event.target.value)}
          placeholder="Enter city"
          required={required}
          aria-invalid={Boolean(cityError.message)}
          aria-describedby={cityError.message ? cityError.id : undefined}
        />
        <FieldError id={cityError.id} message={cityError.message} />
      </label>
      <div className="form-grid form-grid-state">
        <label>
          State
          <select
            value={address.state}
            onChange={(event) => onChange("state", event.target.value)}
            required={required}
            aria-invalid={Boolean(stateError.message)}
            aria-describedby={stateError.message ? stateError.id : undefined}
          >
            <option value="">Select a state</option>
            <option>Oregon</option>
            <option>California</option>
            <option>New York</option>
            <option>Washington</option>
          </select>
          <FieldError id={stateError.id} message={stateError.message} />
        </label>
        <label>
          Zip Code
          <input
            value={address.zip}
            onChange={(event) => onChange("zip", event.target.value)}
            placeholder="ZIP code"
            required={required}
            aria-invalid={Boolean(zipError.message)}
            aria-describedby={zipError.message ? zipError.id : undefined}
          />
          <FieldError id={zipError.id} message={zipError.message} />
        </label>
      </div>
      <label>
        Phone Number (optional)
        <input
          type="tel"
          value={address.phone}
          onChange={(event) => onChange("phone", event.target.value)}
          placeholder="0123456789"
        />
      </label>
    </>
  );
}

export default function OrderPage({
  onNavigate,
  onComplete,
}: {
  onNavigate: (view: View, book?: Book) => void;
  onComplete: (receipt: OrderReceipt) => void;
}) {
  const { cartItems, setCartItems } = useCart();
  const [step, setStep] = useState<CheckoutStep>(0);
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>("U.S. Standard");
  const [redeemReward, setRedeemReward] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("Credit / debit card");
  const [identityMethod, setIdentityMethod] = useState<"Log In" | "Check Out as Guest">(
    "Check Out as Guest",
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [birthday, setBirthday] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardExpiration, setCardExpiration] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ErrorField, string>>>({});
  const [cartError, setCartError] = useState("");
  const [promo, setPromo] = useState("");
  const [appliedPromo, setAppliedPromo] = useState("");
  const [giftMessage, setGiftMessage] = useState(false);
  const [addressSelection, setAddressSelection] = useState<AddressSelection>("saved");
  const [address, setAddress] = useState(emptyAddress);
  const [billingSameAsShipping, setBillingSameAsShipping] = useState(true);
  const [billingAddress, setBillingAddress] = useState(emptyAddress);

  const itemCount = cartItems.reduce((count, book) => count + book.quantity, 0);
  const subtotal = cartItems.reduce((total, book) => {
    return total + Number(book.price.replace("$", "")) * book.quantity;
  }, 0);
  const shipping = shippingPrices[shippingMethod];
  const total = subtotal + shipping;
  const money = (amount: number) => `$${amount.toFixed(2)}`;
  const selectedAddress = addressSelection === "saved" ? savedAddress : address;
  const billingAddressIsDifferent =
    !billingSameAsShipping && !addressesMatch(selectedAddress, billingAddress);

  function clearFieldError(field: ErrorField) {
    setFieldErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function updateAddress(field: AddressField, value: string) {
    setAddress((current) => ({ ...current, [field]: value }));
    clearFieldError(field);
  }

  function updateBillingAddress(field: AddressField, value: string) {
    setBillingAddress((current) => ({ ...current, [field]: value }));
    clearFieldError(getBillingAddressErrorField(field));
  }

  function clearBillingAddressErrors() {
    setFieldErrors((current) => {
      const next = { ...current };
      for (const [field] of requiredAddressFields) {
        delete next[getBillingAddressErrorField(field)];
      }
      return next;
    });
  }

  function updateInput(
    field: "email" | "password" | "cardNumber" | "cardCvv" | "cardExpiration",
    value: string,
    setValue: (value: string) => void,
  ) {
    setValue(value);
    clearFieldError(field);
  }

  function goBack() {
    setStep((current) => (current === 2 ? 0 : (Math.max(0, current - 1) as CheckoutStep)));
  }

  function changeQuantity(cartId: string, change: number) {
    setCartItems((current) =>
      current.map((item) =>
        item.cartId === cartId
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item,
      ),
    );
  }

  function updateBook(cartId: string, field: "condition" | "format", value: string) {
    setCartItems((current) =>
      current.map((book) => {
        if (book.cartId !== cartId) return book;

        const condition = field === "condition" ? value : book.condition;
        const format = field === "format" ? value : book.format;
        const baseFormatPrice =
          checkoutFormatPrices[book.baseBook.format] ?? checkoutFormatPrices.Paperback;
        const selectedFormatPrice = checkoutFormatPrices[format] ?? checkoutFormatPrices.Paperback;
        const baseConditionPrice =
          checkoutConditionPrices[book.baseBook.condition] ?? checkoutConditionPrices.Good;
        const selectedConditionPrice =
          checkoutConditionPrices[condition] ?? checkoutConditionPrices.Good;
        const basePrice = Number.parseFloat(book.baseBook.price.replace(/[^0-9.]/g, ""));
        const price =
          basePrice *
          (selectedFormatPrice / baseFormatPrice) *
          (selectedConditionPrice / baseConditionPrice);

        return {
          ...book,
          [field]: value,
          price: money(price),
        };
      }),
    );
  }

  function continueCheckout() {
    const errors: Partial<Record<ErrorField, string>> = {};

    if (step === 1) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        errors.email = "Enter a valid email address.";
      }
      if (password.trim().length < 6) {
        errors.password = "Enter a password with at least 6 characters.";
      }
    }

    if (step === 2 && addressSelection === "new") {
      for (const [field, label] of requiredAddressFields) {
        if (!address[field].trim()) {
          errors[field] = `${label} is required.`;
        }
      }
    }

    if (step === 3 && !billingSameAsShipping) {
      for (const [field, label] of requiredAddressFields) {
        if (!billingAddress[field].trim()) {
          errors[getBillingAddressErrorField(field)] = `${label} is required.`;
        }
      }
    }

    if (step === 3 && paymentMethod === "Credit / debit card") {
      const digits = cardNumber.replace(/\D/g, "");
      if (digits.length < 12 || digits.length > 19) {
        errors.cardNumber = "Enter a card number with 12 to 19 digits.";
      }
      if (!/^\d{3,4}$/.test(cardCvv)) {
        errors.cardCvv = "Enter a 3- or 4-digit security code.";
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiration)) {
        errors.cardExpiration = "Enter an expiration date in MM/YY format.";
      }
    }

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    if (step === 3) {
      setStep(4);
    } else {
      setStep((current) => (current + 1) as CheckoutStep);
    }
  }

  return (
    <>
      <Header onNavigate={onNavigate} showBack />
      <main className={`order-page checkout-flow ${step === 0 ? "checkout-cart-page" : ""}`}>
        {step > 0 && (
          <nav className="checkout-steps" aria-label="Checkout progress">
            <ol>
              {stepNames.map((name, index) => {
                const stepNumber = index + 1;
                return (
                  <li
                    key={name}
                    className={stepNumber === step ? "active" : stepNumber < step ? "complete" : ""}
                    aria-current={stepNumber === step ? "step" : undefined}
                  >
                    <span>0{stepNumber}</span> {name}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        {step === 0 && (
          <>
            <div className="checkout-cart-heading">
              <span className="eyebrow">Shopping cart</span>
              <button type="button" className="text-button" onClick={() => onNavigate("home")}>
                <Icon name="arrow" size={15} /> Continue shopping
              </button>
              <h1>Your shopping cart</h1>
              <p className="cart-heading-total">
                {itemCount} {itemCount === 1 ? "item" : "items"} <span>·</span> Subtotal{" "}
                {money(subtotal)} USD
              </p>
            </div>
            <div className="cart-layout">
              <div className="cart-details">
                <section className="checkout-cart-items" aria-label="Items in your cart">
                  {cartItems.map((book) => (
                    <article className="checkout-cart-item" key={book.cartId}>
                      <BookCover book={book} />
                      <div className="checkout-book-copy">
                        <strong>{book.longTitle ?? book.title}</strong>
                        <span>By {book.author}</span>
                        <label>
                          Condition
                          <select
                            aria-label={`Condition for ${book.title}`}
                            value={book.condition}
                            onChange={(event) => {
                              const condition = conditionOptions.find(
                                (option) => option === event.target.value,
                              );
                              if (condition) updateBook(book.cartId, "condition", condition);
                            }}
                          >
                            {conditionOptions.map((condition) => (
                              <option key={condition} value={condition}>
                                {condition} · {money(checkoutConditionPrices[condition])}
                              </option>
                            ))}
                          </select>
                        </label>
                        <label>
                          Format
                          <select
                            aria-label={`Format for ${book.title}`}
                            value={book.format}
                            onChange={(event) => {
                              const format = formatOptions.find(
                                (option) => option === event.target.value,
                              );
                              if (format) updateBook(book.cartId, "format", format);
                            }}
                          >
                            {formatOptions.map((format) => (
                              <option key={format} value={format}>
                                {format} · {money(checkoutFormatPrices[format])}
                              </option>
                            ))}
                          </select>
                        </label>
                        <b>
                          {book.price} each · List price {book.list}
                        </b>
                        <div className="cart-quantity">
                          <span>Quantity</span>
                          <button
                            type="button"
                            aria-label={`Decrease ${book.title} quantity`}
                            onClick={() => changeQuantity(book.cartId, -1)}
                          >
                            −
                          </button>
                          <b>{book.quantity}</b>
                          <button
                            type="button"
                            aria-label={`Increase ${book.title} quantity`}
                            onClick={() => changeQuantity(book.cartId, 1)}
                          >
                            +
                          </button>
                          <button
                            type="button"
                            className="remove-item"
                            onClick={() =>
                              setCartItems((current) =>
                                current.filter((item) => item.cartId !== book.cartId),
                              )
                            }
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </section>
                <label className="gift-message-toggle">
                  <input
                    type="checkbox"
                    checked={giftMessage}
                    onChange={(event) => setGiftMessage(event.target.checked)}
                  />
                  Add Gift Message for free
                </label>
                {giftMessage && (
                  <textarea
                    className="gift-message"
                    aria-label="Gift message"
                    placeholder="Write a short gift message"
                    rows={3}
                  />
                )}
                <section className="order-card reward-redemption" aria-label="Current rewards">
                  <div>
                    <span className="reward-icon">
                      <Icon name="star" size={20} />
                    </span>
                    <p>
                      <strong>Current Rewards</strong>
                      <span>600 points available</span>
                    </p>
                  </div>
                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={redeemReward}
                      onChange={(event) => setRedeemReward(event.target.checked)}
                      aria-label="Redeem reward"
                    />
                    <span aria-hidden="true" />
                    <i>Redeem reward</i>
                  </label>
                </section>
                <section className="order-card cart-shipping-card">
                  <h2>Shipping Method</h2>
                  <div className="shipping-options">
                    {(["U.S. Standard", "Expedited", "Express"] as ShippingMethod[]).map((method) => (
                      <label key={method}>
                        <input
                          type="radio"
                          name="shipping-method"
                          checked={shippingMethod === method}
                          onChange={() => setShippingMethod(method)}
                        />
                        <span>
                          {method === "U.S. Standard"
                            ? "U.S. Standard · FREE"
                            : `${method} · ${money(shippingPrices[method])}`}
                        </span>
                      </label>
                    ))}
                  </div>
                  <p>
                    Shipping options and rates are illustrative except the reference free standard
                    shipping.
                  </p>
                </section>
              </div>
              <aside className="cart-sidebar" aria-label="Checkout summary">
                <OrderSummary
                  subtotal={subtotal}
                  shipping={shipping}
                  shippingMethod={shippingMethod}
                  total={total}
                  itemCount={itemCount}
                />
                {cartError && (
                  <p className="checkout-error" role="alert">
                    {cartError}
                  </p>
                )}
                <button
                  type="button"
                  className="checkout-button"
                  onClick={() => {
                    if (cartItems.length === 0) {
                      setCartError("Your cart is empty. Add a book before continuing.");
                      return;
                    }
                    setCartError("");
                    setStep(1);
                  }}
                >
                  Proceed to Checkout
                </button>
              </aside>
            </div>
          </>
        )}

        {step > 0 && step < 4 && (
          <>
            {step === 1 && (
              <>
                <section className="checkout-section-heading">
                  <h1>Identify yourself</h1>
                  <p>Log in or continue as a guest.</p>
                </section>
                <div className="identity-options" role="group" aria-label="Checkout identity">
                  {(["Log In", "Check Out as Guest"] as const).map((option) => (
                    <button
                      type="button"
                      key={option}
                      className={identityMethod === option ? "selected" : ""}
                      onClick={() => setIdentityMethod(option)}
                    >
                      <span aria-hidden="true">{identityMethod === option ? "◉" : "○"}</span>
                      {option}
                    </button>
                  ))}
                </div>
                <section className="order-card checkout-form-card">
                  <h2>{identityMethod === "Log In" ? "Log in" : "Guest checkout"}</h2>
                  <label>
                    Email address
                    <input
                      type="email"
                      value={email}
                      onChange={(event) =>
                        updateInput("email", event.target.value, setEmail)
                      }
                      placeholder="you@example.com"
                      autoComplete="email"
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? "email-error" : undefined}
                    />
                    <FieldError id="email-error" message={fieldErrors.email} />
                  </label>
                  <label>
                    {identityMethod === "Log In" ? "Password" : "Create password"}
                    <input
                      type="password"
                      value={password}
                      onChange={(event) =>
                        updateInput("password", event.target.value, setPassword)
                      }
                      placeholder={
                        identityMethod === "Log In"
                          ? "Enter your password"
                          : "Create a password"
                      }
                      autoComplete={
                        identityMethod === "Log In" ? "current-password" : "new-password"
                      }
                      aria-invalid={Boolean(fieldErrors.password)}
                      aria-describedby={fieldErrors.password ? "password-error" : undefined}
                    />
                    <FieldError id="password-error" message={fieldErrors.password} />
                  </label>
                  {identityMethod === "Check Out as Guest" && (
                    <div className="guest-optional-fields">
                      <label>
                        Birthday (optional)
                        <input
                          type="date"
                          value={birthday}
                          onChange={(event) => setBirthday(event.target.value)}
                          placeholder="MM/DD/YYYY"
                          autoComplete="bday"
                        />
                      </label>
                      <label>
                        Phone number (optional)
                        <input
                          type="tel"
                          value={guestPhone}
                          onChange={(event) => setGuestPhone(event.target.value)}
                          placeholder="0123456789"
                          autoComplete="tel"
                        />
                      </label>
                    </div>
                  )}
                  {identityMethod === "Log In" && (
                    <label className="remember-login">
                      <input
                        type="checkbox"
                        onChange={(event) => {
                          if (event.target.checked) {
                            updateInput("email", sampleLogin.email, setEmail);
                            updateInput("password", sampleLogin.password, setPassword);
                          }
                        }}
                      />
                      Use sample login ({sampleLogin.email} / {sampleLogin.password})
                    </label>
                  )}
                </section>
                <p className="checkout-demo-note">
                  Prototype only. Use sample details rather than entering personal information.
                </p>
              </>
            )}

            {step === 2 && (
              <>
                <section className="checkout-section-heading">
                  <h1>Choose a Shipping Address</h1>
                  <p>Select the saved address or add a new one.</p>
                </section>
                <label className="saved-address">
                  <input
                    type="radio"
                    name="saved-address"
                    checked={addressSelection === "saved"}
                    onChange={() => {
                      setAddressSelection("saved");
                      setFieldErrors({});
                    }}
                  />
                  <span>
                    <strong>Use saved address</strong>
                    <small>
                      {savedAddress.firstName} {savedAddress.lastName}
                      <br />
                      {savedAddress.street}
                      <br />
                      {savedAddress.city}, {savedAddress.state} {savedAddress.zip}
                      <br />
                      U.S.A.
                    </small>
                  </span>
                </label>
                <section className="order-card checkout-form-card shipping-address-card">
                  <label className="address-option">
                    <input
                      type="radio"
                      name="saved-address"
                      checked={addressSelection === "new"}
                      onChange={() => {
                        setAddressSelection("new");
                        setFieldErrors({});
                      }}
                    />
                    Add a new shipping address
                  </label>
                  <AddressFields
                    address={address}
                    onChange={updateAddress}
                    fieldErrors={fieldErrors}
                    fieldPrefix="shipping"
                    required={addressSelection === "new"}
                  />
                </section>
              </>
            )}

            {step === 3 && (
              <>
                <section className="checkout-section-heading">
                  <h1>Payment Method</h1>
                  <p>Choose how you want to pay. No payment is processed in this prototype.</p>
                </section>
                <section className="order-card checkout-form-card payment-card">
                  <label className="payment-choice">
                    <input
                      type="radio"
                      name="payment-method"
                      checked={paymentMethod === "Credit / debit card"}
                      onChange={() => setPaymentMethod("Credit / debit card")}
                    />
                    Add a new credit/debit card
                  </label>
                  {paymentMethod === "Credit / debit card" && (
                    <>
                      <p className="accepted-cards">VISA · Mastercard · AMEX · Discover</p>
                      <label>
                        Card Number
                        <input
                          inputMode="numeric"
                          value={cardNumber}
                          onChange={(event) =>
                            updateInput("cardNumber", event.target.value, setCardNumber)
                          }
                          placeholder="Card Number"
                          autoComplete="off"
                          aria-invalid={Boolean(fieldErrors.cardNumber)}
                          aria-describedby={fieldErrors.cardNumber ? "card-number-error" : undefined}
                        />
                        <FieldError id="card-number-error" message={fieldErrors.cardNumber} />
                      </label>
                      <div className="form-grid">
                        <label>
                          CVV
                          <input
                            inputMode="numeric"
                            value={cardCvv}
                            onChange={(event) =>
                              updateInput("cardCvv", event.target.value, setCardCvv)
                            }
                            placeholder="CVV"
                            autoComplete="off"
                            aria-invalid={Boolean(fieldErrors.cardCvv)}
                            aria-describedby={fieldErrors.cardCvv ? "card-cvv-error" : undefined}
                          />
                          <FieldError id="card-cvv-error" message={fieldErrors.cardCvv} />
                        </label>
                        <label>
                          Expiration Date (MM/YY)
                          <input
                            value={cardExpiration}
                            onChange={(event) =>
                              updateInput("cardExpiration", event.target.value, setCardExpiration)
                            }
                            placeholder="MM/YY"
                            autoComplete="off"
                            aria-invalid={Boolean(fieldErrors.cardExpiration)}
                            aria-describedby={
                              fieldErrors.cardExpiration ? "card-expiration-error" : undefined
                            }
                          />
                          <FieldError
                            id="card-expiration-error"
                            message={fieldErrors.cardExpiration}
                          />
                        </label>
                      </div>
                      <label className="remember-login">
                        <input
                          type="checkbox"
                          onChange={(event) => {
                            if (event.target.checked) {
                              updateInput("cardNumber", sampleCard.number, setCardNumber);
                              updateInput("cardCvv", sampleCard.cvv, setCardCvv);
                              updateInput(
                                "cardExpiration",
                                sampleCard.expiration,
                                setCardExpiration,
                              );
                            }
                          }}
                        />
                        Use sample card (test data only)
                      </label>
                    </>
                  )}
                  <hr />
                  <label className="payment-choice payment-billing">
                    <input
                      type="checkbox"
                      checked={billingSameAsShipping}
                      onChange={(event) => {
                        setBillingSameAsShipping(event.target.checked);
                        clearBillingAddressErrors();
                      }}
                    />
                    Billing Address same as Shipping Address
                  </label>
                  {billingSameAsShipping ? (
                    <p className="billing-address">
                      {selectedAddress.firstName} {selectedAddress.lastName}
                      <br />
                      {selectedAddress.street}
                      <br />
                      {selectedAddress.city}, {selectedAddress.state} {selectedAddress.zip}
                      <br />
                      U.S.A.
                    </p>
                  ) : (
                    <div className="billing-address-fields">
                      <strong>Billing address</strong>
                      <AddressFields
                        address={billingAddress}
                        onChange={updateBillingAddress}
                        fieldErrors={fieldErrors}
                        fieldPrefix="billing"
                        required
                      />
                    </div>
                  )}
                </section>
                <section className="order-card other-payments">
                  <h2>Other Payment Methods</h2>
                  <div>
                    {(["PayPal", "G Pay", "Venmo"] as const).map((method) => (
                      <button
                        type="button"
                        key={method}
                        className={paymentMethod === method ? "selected" : ""}
                        onClick={() => setPaymentMethod(method)}
                      >
                        {paymentMethod === method ? "◉" : "○"} {method}
                      </button>
                    ))}
                  </div>
                  <p>Selected: {paymentMethod}</p>
                </section>
                <section className="order-card checkout-promos">
                  <h2>Order Details</h2>
                  <strong>Use a Promo Code or e-Gift Card</strong>
                  <label>
                    Promo Code
                    <span className="promo-form">
                      <input value={promo} onChange={(event) => setPromo(event.target.value)} placeholder="Enter promo code" />
                      <button
                        type="button"
                        onClick={() => setAppliedPromo(promo.trim() ? promo.trim().toUpperCase() : "")}
                      >
                        Apply
                      </button>
                    </span>
                  </label>
                  {appliedPromo && <p className="applied">Code {appliedPromo} applied.</p>}
                  <small>Use a valid demo code to try a discount.</small>
                </section>
              </>
            )}

            <OrderSummary
              subtotal={subtotal}
              shipping={shipping}
              shippingMethod={shippingMethod}
              total={total}
              itemCount={itemCount}
            />
            <button type="button" className="checkout-button" onClick={continueCheckout}>
              {step === 1
                ? "Continue to Shipping"
                : step === 2
                  ? "Continue to Payment"
                  : "Continue to Order Review"}
            </button>
            <button type="button" className="checkout-back-link" onClick={goBack}>
              <Icon name="arrow" size={14} /> Back to {step === 1 ? "Cart" : step === 2 ? "Cart" : step === 3 ? "Shipping" : "Payment"}
            </button>
          </>
        )}

        {step === 4 && (
          <>
            <section className="checkout-section-heading review-heading">
              <h1>Review your order</h1>
              <p>Check your books, shipping information, and final total before placing the order.</p>
            </section>
            <section className="order-card review-card">
              <div className="review-card-heading">
                <h2>Items in your order</h2>
                <button type="button" className="text-button" onClick={() => setStep(0)}>
                  Edit cart
                </button>
              </div>
              {cartItems.map((book) => (
                <div className="review-book" key={book.cartId}>
                  <BookCover book={book} />
                  <p>
                    <strong>{book.longTitle ?? book.title}</strong>
                    <span>Condition: {book.condition}</span>
                    <span>Format: {book.format}</span>
                    <span>Quantity: {book.quantity}</span>
                    <b>{book.price} each</b>
                  </p>
                </div>
              ))}
            </section>
            <section className="order-card review-card">
              <div className="review-card-heading">
                <h2>Shipping address</h2>
                <button type="button" className="text-button" onClick={() => setStep(2)}>
                  Edit
                </button>
              </div>
              <p className="review-address">
                {selectedAddress.firstName} {selectedAddress.lastName}
                <br />
                {selectedAddress.street}
                <br />
                {selectedAddress.city}, {selectedAddress.state} {selectedAddress.zip}
                <br />
                U.S.A.
                <strong>{shippingMethod}</strong>
              </p>
            </section>
            {billingAddressIsDifferent && (
              <section className="order-card review-card">
                <div className="review-card-heading">
                  <h2>Billing address</h2>
                  <button type="button" className="text-button" onClick={() => setStep(3)}>
                    Edit
                  </button>
                </div>
                <p className="review-address">
                  {billingAddress.firstName} {billingAddress.lastName}
                  {billingAddress.business && (
                    <>
                      <br />
                      {billingAddress.business}
                    </>
                  )}
                  <br />
                  {billingAddress.street}
                  {billingAddress.apt && (
                    <>
                      <br />
                      {billingAddress.apt}
                    </>
                  )}
                  <br />
                  {billingAddress.city}, {billingAddress.state} {billingAddress.zip}
                  <br />
                  U.S.A.
                  {billingAddress.phone && (
                    <>
                      <br />
                      {billingAddress.phone}
                    </>
                  )}
                </p>
              </section>
            )}
            <section className="order-card review-card">
              <div className="review-card-heading">
                <h2>Payment method</h2>
                <button type="button" className="text-button" onClick={() => setStep(3)}>
                  Edit
                </button>
              </div>
              <p className="review-payment">Selected: {paymentMethod}</p>
            </section>
            <OrderSummary
              subtotal={subtotal}
              shipping={shipping}
              shippingMethod={shippingMethod}
              total={total}
              itemCount={itemCount}
            />
            <button
              type="button"
              className="checkout-button"
              onClick={() =>
                onComplete({
                  itemCount,
                  subtotal,
                  shipping,
                  shippingMethod,
                  total,
                  paymentMethod,
                  address: selectedAddress,
                  ...(billingAddressIsDifferent ? { billingAddress } : {}),
                })
              }
            >
              Place Order
            </button>
            <button type="button" className="checkout-back-link" onClick={() => setStep(3)}>
              <Icon name="arrow" size={14} /> Back to Payment
            </button>
          </>
        )}
      </main>
    </>
  );
}
