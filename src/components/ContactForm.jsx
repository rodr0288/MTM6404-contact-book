import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";  // Importa Link aquí
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase/db";

const ContactForm = () => {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "" });
  const navigate = useNavigate();

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.email) {
      alert("Por favor completa todos los campos.");
      return;
    }
    try {
      const docRef = await addDoc(collection(db, "contacts"), form);
      navigate(`/contact/${docRef.id}`);  // Redirige a detalle del contacto creado
    } catch (error) {
      alert("Error creando contacto");
    }
  };

  return (
    <div className="container mt-4">
      <h2>New Contact</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Name</label>
          <input
            type="text"
            name="firstName"
            className="form-control"
            value={form.firstName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label>Last Name</label>
          <input
            type="text"
            name="lastName"
            className="form-control"
            value={form.lastName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="btn btn-success me-2">Create</button>
        <Link to="/" className="btn bg-dark text-white me-2">
        Back to list
        </Link>
      </form>
    </div>
  );
};

export default ContactForm;
