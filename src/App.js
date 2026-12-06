import React, { useState } from "react";
import "./styles.css";

const foodList = [
  { name: "Makke ki roti", emoji: "🫓", img: "/foods/makke.jpg" },
  { name: "Gehu ki roti", emoji: "🥖", img: "/foods/gehu.jpg" },
  { name: "Raahta", emoji: "🥣", img: "/foods/raahta.jpg" },
  { name: "Daliya", emoji: "🍲", img: "/foods/daliya.jpg" },
  { name: "Dhaal Bhati Churma", emoji: "🍛", img: "/foods/dhaal.jpg" },
];

const paymentList = ["UPI", "Card", "Cash on Entry"];
const statusList = ["Single", "Committed"];

const UPI_ID = "7906457533-1@nyes";
const PAYEE = "Sunil Pandey";

// Shows the photo; if the file is missing, shows an emoji instead
const FoodImage = ({ food }) => {
  const [failed, setFailed] = useState(false);
  if (failed) return <span className="food-emoji">{food.emoji}</span>;
  return (
    <img
      src={food.img}
      alt={food.name}
      className="food-img"
      onError={() => setFailed(true)}
    />
  );
};

const App = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");
  const [status, setStatus] = useState("");
  const [foods, setFoods] = useState([]);
  const [payment, setPayment] = useState("");
  const [txnId, setTxnId] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(null);

  const toggleFood = (food) => {
    setFoods(
      foods.includes(food) ? foods.filter((f) => f !== food) : [...foods, food]
    );
  };

  const copyUpi = () => {
    navigator.clipboard.writeText(UPI_ID);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!gender) {
      setError("Please choose your gender.");
      return;
    }
    if (!status) {
      setError("Please choose Single or Committed.");
      return;
    }
    if (foods.length === 0) {
      setError("Please select at least one food.");
      return;
    }
    if (!payment) {
      setError("Please select a payment method.");
      return;
    }
    if (payment === "UPI" && !/^\d{12}$/.test(txnId)) {
      setError("After paying, enter the 12-digit UPI transaction ID (UTR).");
      return;
    }

    setError("");
    setSubmitted({ name, email, gender, status, foods, payment, txnId });
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setGender("");
    setStatus("");
    setFoods([]);
    setPayment("");
    setTxnId("");
    setError("");
    setSubmitted(null);
  };

  return (
    <div className="page">
      {/* Hero banner */}
      <header className="hero">
        <img
          src="/newyear.jpg"
          alt=""
          className="hero-img"
          onError={(e) => (e.target.style.display = "none")}
        />
        <div className="hero-overlay">
          <p className="hero-tag">🥳 You are invited</p>
          <h1>🎉 NEW YEAR PARTY 2027 🎉</h1>
          <p className="hero-msg">
            Let's welcome 2027 with happiness, fun, music, and unforgettable
            memories! 🥂🎊
          </p>
          <p className="hero-from">❤️ Mandeep Bhai Ki Taraf Se ❤️</p>
          <p className="hero-wish">
            🎆 HAPPY NEW YEAR 2027 🎆
            <br />
            आप सभी को नए साल की हार्दिक शुभकामनाएँ! 🎉
            <br />
            May this New Year bring lots of happiness, success, love, and
            prosperity to everyone. 💫
          </p>
          <p className="hero-sub">31 December · 8:00 PM onwards</p>
        </div>
      </header>

      {/* Form card */}
      <main className="card">
        {submitted ? (
          <div className="success">
            <div className="success-icon">✓</div>
            <h2>Registration Successful</h2>
            <p className="muted">We can't wait to see you at the party!</p>

            <div className="summary">
              <div>
                <span>Name</span>
                <strong>{submitted.name}</strong>
              </div>
              <div>
                <span>Email</span>
                <strong>{submitted.email}</strong>
              </div>
              <div>
                <span>Gender</span>
                <strong>{submitted.gender}</strong>
              </div>
              <div>
                <span>Status</span>
                <strong>{submitted.status}</strong>
              </div>
              <div>
                <span>Foods</span>
                <strong>{submitted.foods.join(", ")}</strong>
              </div>
              <div>
                <span>Payment</span>
                <strong>
                  {submitted.payment}
                  {submitted.payment === "UPI" && ` (Txn: ${submitted.txnId})`}
                </strong>
              </div>
            </div>

            <button className="btn btn-primary" onClick={handleReset}>
              New Registration
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <h2>Register Now</h2>
            <p className="muted">Fill in your details to reserve your spot.</p>

            <div className="grid-2">
              <div className="field">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="field">
              <label>Gender</label>
              <div className="pills">
                {["Male", "Female"].map((g) => (
                  <label
                    key={g}
                    className={`pill ${gender === g ? "active" : ""}`}
                  >
                    <input
                      type="radio"
                      name="gender"
                      value={g}
                      checked={gender === g}
                      onChange={(e) => setGender(e.target.value)}
                    />
                    {g}
                  </label>
                ))}
              </div>
            </div>

            <div className="field">
              <label>Relationship Status</label>
              <div className="pills">
                {statusList.map((s) => (
                  <label
                    key={s}
                    className={`pill ${status === s ? "active" : ""}`}
                  >
                    <input
                      type="radio"
                      name="status"
                      value={s}
                      checked={status === s}
                      onChange={(e) => setStatus(e.target.value)}
                    />
                    {s}
                  </label>
                ))}
              </div>
            </div>

            <div className="field">
              <label>Select Your Foods</label>
              <div className="food-grid">
                {foodList.map((food) => (
                  <label
                    key={food.name}
                    className={`food-card ${
                      foods.includes(food.name) ? "selected" : ""
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={foods.includes(food.name)}
                      onChange={() => toggleFood(food.name)}
                    />
                    <FoodImage food={food} />
                    <span className="food-name">{food.name}</span>
                    <span className="tick">✓</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="field">
              <label>Payment Method</label>
              <div className="pills">
                {paymentList.map((p) => (
                  <label
                    key={p}
                    className={`pill ${payment === p ? "active" : ""}`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={p}
                      checked={payment === p}
                      onChange={(e) => setPayment(e.target.value)}
                    />
                    {p}
                  </label>
                ))}
              </div>
            </div>

            {payment === "UPI" && (
              <div className="upi-box">
                <p className="upi-title">Scan &amp; pay using any UPI app</p>

                <img
                  src="/scanner.jpeg"
                  alt="UPI QR code"
                  className="upi-qr"
                  onError={(e) => (e.target.style.display = "none")}
                />

                <p className="upi-name">{PAYEE}</p>
                <p className="upi-id">UPI ID: {UPI_ID}</p>

                <div className="upi-actions">
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={copyUpi}
                  >
                    {copied ? "Copied ✓" : "Copy UPI ID"}
                  </button>
                  <a
                    className="btn btn-primary upi-link"
                    href={`upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(
                      PAYEE
                    )}&cu=INR`}
                  >
                    Pay in UPI app
                  </a>
                </div>

                <div className="field">
                  <label htmlFor="txn">UPI Transaction ID (UTR)</label>
                  <input
                    id="txn"
                    type="text"
                    inputMode="numeric"
                    maxLength={12}
                    placeholder="12-digit transaction ID"
                    value={txnId}
                    onChange={(e) => setTxnId(e.target.value)}
                  />
                </div>
              </div>
            )}

            {error && <p className="error">{error}</p>}

            <div className="actions">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={handleReset}
              >
                Reset
              </button>
              <button type="submit" className="btn btn-primary">
                Submit
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
};

export default App;
