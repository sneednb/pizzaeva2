import { useState } from "react";

export default function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    repetirPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.repetirPassword) {
      alert("Las contraseñas no coinciden.");
      return;
    }

    try {
      const res = await fetch("http://localhost:8080/api/crear-cuenta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          phone: formData.phone,
        }),
      });

      const text = await res.text();
      alert(text);

      // limpiar campos
      setFormData({
        name: "",
        email: "",
        phone: "",
        password: "",
        repetirPassword: "",
      });
    } catch (error) {
      alert("Error al crear la cuenta.");
      console.error(error);
    }
  };

  return (
    <div className="card" style={{ maxWidth: 500, margin: "40px auto" }}>
      <h2 style={{ marginBottom: "8px" }}>Crear cuenta</h2>
      <p style={{ color: "var(--muted)", marginBottom: "24px" }}>
        Completa tus datos para registrarte.
      </p>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          <div style={{ gridColumn: "1 / span 2" }}>
            <label htmlFor="name" style={{ display: "block", marginBottom: "6px" }}>
              Nombre completo
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className="input"
              placeholder="Tu nombre completo"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="email" style={{ display: "block", marginBottom: "6px" }}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="input"
              placeholder="tuemail@ejemplo.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="phone" style={{ display: "block", marginBottom: "6px" }}>
              Teléfono
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              className="input"
              placeholder="Teléfono"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="password" style={{ display: "block", marginBottom: "6px" }}>
              Contraseña
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className="input"
              placeholder="Contraseña"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="repetirPassword" style={{ display: "block", marginBottom: "6px" }}>
              Repetir contraseña
            </label>
            <input
              id="repetirPassword"
              name="repetirPassword"
              type="password"
              className="input"
              placeholder="Repetir contraseña"
              value={formData.repetirPassword}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <button type="submit" className="btn primary" style={{ alignSelf: "flex-end" }}>
          Crear cuenta
        </button>
      </form>
    </div>
  );
}
