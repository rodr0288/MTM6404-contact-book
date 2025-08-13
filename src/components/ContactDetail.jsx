import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { doc, getDoc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase/db";

const ContactDetail = () => {
  const { id } = useParams();
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchContact = async () => {
      const docRef = doc(db, "contacts", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setContact(docSnap.data());
        setLoading(false);
      } else {
        setLoading(false);
        alert("Contact not found.");
        navigate("/");
      }
    };
    fetchContact();
  }, [id, navigate]);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this contact")) {
      await deleteDoc(doc(db, "contacts", id));
      navigate("/");
    }
  };

  if (loading) return <p>Loading contact...</p>;
  if (!contact) return <p>Contact not found.</p>;

  return (
    <div className="container mt-4">
      <div className="card p-3">
        <h2>{contact.firstName} {contact.lastName}</h2>
        <p><strong>Email:</strong> {contact.email}</p>
  
        <div className="d-flex gap-2">
          <Link to={`/edit/${id}`} className="btn btn-primary btn-sm">Editar</Link>
          <button onClick={handleDelete} className="btn btn-danger btn-sm">Delete</button>
          <Link to="/" className="btn bg-dark text-white me-2 btn-sm">Back to list</Link>
        </div>
      </div>
    </div>
  );
};

export default ContactDetail;
