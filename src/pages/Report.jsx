import { useState, useEffect } from "react";

export default function Report() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    type: "",
    customIssue: "",
    title: "",
    description: "",
  });

  const [reports, setReports] = useState([]); // ADDED FOR HISTORY

  // FETCH HISTORY WHEN PAGE LOADS
  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    const res = await fetch("http://localhost:5000/reports");
    const data = await res.json();
    setReports(data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // PHONE VALIDATION (only digits + must start 6-9 + total 10 chars)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(form.phone)) {
      alert(
        "Invalid Phone Number ❌\nEnter a valid 10-digit Indian number starting with 6,7,8, or 9"
      );
      return;
    }

    const res = await fetch("http://localhost:5000/report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    alert(data.message);

    // RESET FORM
    setForm({
      name: "",
      email: "",
      phone: "",
      type: "",
      customIssue: "",
      title: "",
      description: "",
    });

    // REFRESH REPORT HISTORY
    fetchReports();
  };

  return (
    <main className="container hero">
      <h1>Report an Issue 🚨</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          background: "#ffeef4",
          padding: "24px",
          borderRadius: "22px",
          boxShadow: "var(--shadow)",
          marginTop: "20px",
          maxWidth: "600px",
        }}
      >
        <label className="label">Full Name (Optional)</label>
        <input
          name="name"
          className="input"
          placeholder="Enter your full name"
          value={form.name}
          onChange={handleChange}
        />

        <label className="label" style={{ marginTop: "16px" }}>
          Email ID (Optional)
        </label>
        <input
          name="email"
          type="email"
          className="input"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
        />

        <label className="label" style={{ marginTop: "16px" }}>
          Phone Number (Only digits allowed)
        </label>
        <input
          name="phone"
          className="input"
          placeholder="Enter 10-digit phone number"
          value={form.phone}
          onChange={(e) => {
            const value = e.target.value;

            // allow only numbers, block letters
            if (/^\d*$/.test(value)) {
              setForm({ ...form, phone: value });
            }
          }}
          maxLength={10} // prevents extra digits
          required
        />

        <label className="label" style={{ marginTop: "16px" }}>
          Issue Title (Max 40 chars)
        </label>
        <input
          name="title"
          className="input"
          placeholder="Short title"
          value={form.title}
          onChange={handleChange}
          maxLength={40}
          required
        />

        <label className="label" style={{ marginTop: "16px" }}>
          Type of Issue
        </label>
        <select
          name="type"
          className="input"
          value={form.type}
          onChange={handleChange}
          required
        >
          <option value="">Select</option>
          <option>Harassment</option>
          <option>Domestic Violence</option>
          <option>Abuse</option>
          <option>Cyber Threat</option>
          <option value="Other">Other</option>
        </select>

        {form.type === "Other" && (
          <div>
            <label className="label" style={{ marginTop: "16px" }}>
              Specify Issue
            </label>
            <input
              name="customIssue"
              className="input"
              placeholder="Describe your custom issue"
              value={form.customIssue}
              onChange={handleChange}
            />
          </div>
        )}

        <label className="label" style={{ marginTop: "16px" }}>
          Description (Max 200 chars)
        </label>
        <textarea
          name="description"
          rows="5"
          className="input"
          placeholder="Describe the issue..."
          value={form.description}
          onChange={handleChange}
          maxLength={200}
          required
        />

        <button className="btn" style={{ marginTop: "20px" }}>
          Submit Report
        </button>
      </form>

      {/* REPORT HISTORY SECTION */}
      <section style={{ marginTop: "50px", width: "100%" }}>
        <h2 style={{ color: "#e24d7a" }}>Your Report History 🗂️</h2>

        {reports.length === 0 ? (
          <p style={{ color: "#6b5f68" }}>No reports submitted yet.</p>
        ) : (
          <div style={{ marginTop: "20px", display: "grid", gap: "20px" }}>
            {reports.map((r) => (
              <div
                key={r._id}
                style={{
                  background: "#fff",
                  padding: "18px",
                  borderRadius: "14px",
                  boxShadow: "var(--shadow)",
                  textAlign: "left",
                }}
              >
                <h3 style={{ color: "#cc3c68" }}>{r.title}</h3>
                <p><strong>Type:</strong> {r.type === "Other" ? r.customIssue : r.type}</p>
                <p><strong>Description:</strong> {r.description}</p>
                <p><strong>Date:</strong> {r.date}</p>

                <p>
                  <strong>Status:</strong>{" "}
                  <span
                    style={{
                      color:
                        r.status === "Completed"
                          ? "green"
                          : r.status === "Under Review"
                          ? "#e6a700"
                          : "red",
                      fontWeight: "bold",
                    }}
                  >
                    {r.status}
                  </span>
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
