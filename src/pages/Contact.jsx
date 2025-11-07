import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    mensaje: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8080/api/contactos/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const text = await res.text();
      alert(text);
      setFormData({ nombre: "", email: "", mensaje: "" });
    } catch (error) {
      alert("Error al enviar el formulario.");
      console.error(error);
    }
  };

  return (
    <div className="card" style={{ maxWidth: 600, margin: "40px auto" }}>
      <h2 style={{ marginBottom: "8px" }}>Contáctanos</h2>
      <p style={{ color: "var(--muted)", marginBottom: "24px" }}>
        Si tienes dudas o quieres hacer un pedido especial, escríbenos:
      </p>

      <form onSubmit={handleSubmit} className="form-contacto" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div>
          <label htmlFor="nombre" style={{ display: "block", marginBottom: "6px", fontWeight: 500 }}>
            Nombre:
          </label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            className="input"
            placeholder="Tu nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="email" style={{ display: "block", marginBottom: "6px", fontWeight: 500 }}>
            Correo:
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="input"
            placeholder="tuemail@ejemplo.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="mensaje" style={{ display: "block", marginBottom: "6px", fontWeight: 500 }}>
            Mensaje:
          </label>
          <textarea
            id="mensaje"
            name="mensaje"
            className="input"
            rows="5"
            placeholder="Escribe tu mensaje..."
            value={formData.mensaje}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <button type="submit" className="btn primary" style={{ alignSelf: "flex-end" }}>
          Enviar
        </button>
      </form>
    </div>
  );
}
