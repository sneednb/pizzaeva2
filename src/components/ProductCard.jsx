import AlertStock from "./AlertStock.jsx";

export default function ProductCard({ p, onAdd }) {
  if (!p) return null;

  const image =
    p.image && p.image !== ""
      ? p.image
      : "https://placehold.co/300x200?text=Pizza";

  return (
    <div className="card">
      <img
        src={image}
        alt={p.name || "Producto"}
        style={{
          width: "100%",
          borderRadius: 12,
          marginBottom: 8,
          background: "#222",
        }}
      />
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 8,
        }}
      >
        <div>
          <h3 style={{ margin: "8px 0" }}>{p.name || "Sin nombre"}</h3>
          <div style={{ color: "var(--muted)" }}>{p.category || "-"}</div>
        </div>
        <AlertStock stock={p.stock ?? 0} />
      </div>
      <p style={{ minHeight: 40 }}>
        {p.description || "Sin descripción disponible."}
      </p>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <strong>${(p.price ?? 7990).toLocaleString("es-CL")}</strong>
        <button className="btn primary" onClick={() => onAdd?.(p)}>
          Añadir
        </button>
      </div>
    </div>
  );
}
