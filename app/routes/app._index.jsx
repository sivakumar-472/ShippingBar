import { useState } from "react";
import { useLoaderData } from "react-router";
import { authenticate } from "../shopify.server";

// ---------------- LOADER ----------------
export const loader = async ({ request }) => {
  await authenticate.admin(request);

  const url = new URL(request.url);
  const response = await fetch(url.origin + "/app/api.load-bar-settings");

  let saved = {};
  try {
    saved = await response.json();
  } catch (err) {
    saved = {};
  }

  return { saved };
};

// ------------- REUSABLE INPUT ------------
function Input({ label, value, onChange, type = "text" }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ fontWeight: 600 }}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          padding: "10px 12px",
          borderRadius: 6,
          border: "1px solid #ccc",
          marginTop: 6,
        }}
      />
    </div>
  );
}

// ------------- COLOR PICKER --------------
function ColorPicker({ label, value, onChange }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <label style={{ fontWeight: 600, display: "block", marginBottom: 6 }}>
        {label}
      </label>

      <div style={{ display: "flex", gap: 10 }}>
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{
            width: 40,
            height: 40,
            border: "none",
            padding: 0,
            cursor: "pointer",
          }}
        />

        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{
            flex: 1,
            padding: "10px 12px",
            borderRadius: 6,
            border: "1px solid #ccc",
          }}
        />
      </div>
    </div>
  );
}

// ---------------- MAIN PAGE ----------------
export default function AppIndex() {
  const { saved } = useLoaderData();

  const [data, setData] = useState({
    title: saved?.title || "My Bar",
    goal: saved?.goal || 10,
    initialMessage: saved?.initialMessage || "Your cart is empty",
    progressMessage: saved?.progressMessage || "Add more to reach free shipping!",
    successMessage: saved?.successMessage || "Congratulations! You got Free Shipping!",
    backgroundColor: saved?.backgroundColor || "#ffffff",
    textColor: saved?.textColor || "#000000",
    specialTextColor: saved?.specialTextColor || "#00c8ff",
    fontFamily: saved?.fontFamily || "Roboto",
    fontSize: saved?.fontSize || 18,
    active: saved?.active || false,
  });

  const setField = (key, value) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const saveSettings = async () => {
    await fetch("/app/api.save-bar-settings", {
      method: "POST",
      body: JSON.stringify(data),
    });

    alert("Saved Successfully!");
  };

  return (
    <div
      style={{
        padding: 30,
        fontFamily: "sans-serif",
        display: "grid",
        gridTemplateColumns: "1.3fr 1fr",
        gap: 30,
      }}
    >

      {/* LEFT SIDE */}
      <div>

        {/* CONTENT CONFIGURATION */}
        <section style={card}>
          <h2 style={title}>Content Configuration</h2>

          <Input label="Title" value={data.title} onChange={(v) => setField("title", v)} />
          <Input label="Free Shipping Goal" type="number" value={data.goal} onChange={(v) => setField("goal", v)} />
          <Input label="Initial Message" value={data.initialMessage} onChange={(v) => setField("initialMessage", v)} />
          <Input label="Progress Message" value={data.progressMessage} onChange={(v) => setField("progressMessage", v)} />
          <Input label="Success Message" value={data.successMessage} onChange={(v) => setField("successMessage", v)} />
        </section>

        {/* STYLE CONFIGURATION */}
        <section style={card}>
          <h2 style={title}>Style Configuration</h2>

          <ColorPicker label="Background Color" value={data.backgroundColor} onChange={(v) => setField("backgroundColor", v)} />
          <ColorPicker label="Text Color" value={data.textColor} onChange={(v) => setField("textColor", v)} />
          <ColorPicker label="Special Text Color" value={data.specialTextColor} onChange={(v) => setField("specialTextColor", v)} />

          <div style={{ marginBottom: 18 }}>
            <label style={{ fontWeight: 600 }}>Font Family</label>
            <select
              value={data.fontFamily}
              onChange={(e) => setField("fontFamily", e.target.value)}
              style={input}
            >
              {[
                "Roboto",
                "Open Sans",
                "Montserrat",
                "Dancing Script",
                "Raleway",
                "Oswald",
                "Lato",
                "Chewy"
              ].map((f) => (
                <option key={f}>{f}</option>
              ))}
            </select>
          </div>

          <Input
            label="Font Size"
            value={data.fontSize}
            type="number"
            onChange={(v) => setField("fontSize", v)}
          />
        </section>

      </div>

      {/* RIGHT SIDE */}
      <div>

        {/* PREVIEW BLOCK */}
        <section style={card}>
  <h2 style={title}>Preview Block</h2>

  {/* Cart Value Input */}
  <div style={{ marginBottom: 16 }}>
    <label style={{ fontWeight: 600 }}>Simulated Cart Value ($)</label>
    <input
      type="number"
      value={data.cart || 0}
      onChange={(e) => setField("cart", Number(e.target.value))}
      style={{
        padding: "10px 12px",
        borderRadius: 6,
        border: "1px solid #ccc",
        width: "150px",
        marginTop: 6,
      }}
    />
  </div>

  {/* Dynamic Message */}
  {(() => {
    const cart = data.cart || 0;
    const goal = Number(data.goal);

    let message = "";
    let color = data.textColor;

    if (cart <= 0) {
      message = data.initialMessage || "Your cart is empty";
    } else if (cart < goal) {
      const diff = goal - cart;
      message =
        data.progressMessage ||
        `Add $${diff} more to reach free shipping!`;

      color = data.specialTextColor;
    } else {
      message = data.successMessage || "Congratulations! You got Free Shipping!";
      color = data.specialTextColor;
    }

    return (
      <div
        style={{
          padding: 20,
          minHeight: 80,
          borderRadius: 8,
          border: "1px solid #ccc",
          backgroundColor: data.backgroundColor,
          color: color,
          fontSize: data.fontSize,
          fontFamily: data.fontFamily,
          textAlign: "center",
        }}
      >
        {message}
      </div>
    );
  })()}
</section>


        {/* SAVE + ACTIVATE */}
        <section style={card}>
          <label style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <input
              type="checkbox"
              checked={data.active}
              onChange={() => setField("active", !data.active)}
            />
            <b>{data.active ? "Active" : "Inactive"}</b>
          </label>

          <button
            onClick={saveSettings}
            style={{
              marginTop: 20,
              padding: "12px 24px",
              backgroundColor: "#008060",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
              fontSize: 16,
            }}
          >
            Save Settings
          </button>
        </section>

      </div>
    </div>
  );
}

// ------------- STYLING --------------
const card = {
  background: "#fafafa",
  padding: 20,
  borderRadius: 10,
  border: "1px solid #ddd",
  marginBottom: 25,
};

const title = {
  marginTop: 0,
  marginBottom: 18,
  fontSize: 22,
  fontWeight: 700,
};

const input = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: 6,
  border: "1px solid #ccc",
  marginTop: 6,
};
