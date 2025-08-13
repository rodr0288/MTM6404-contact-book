import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "../firebase/db";

const ContactList = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const q = query(collection(db, "contacts"), orderBy("lastName"));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setContacts(data);
      } catch (err) {
        setError("Error creating contact");
      } finally {
        setLoading(false);
      }
    };
    fetchContacts();
  }, []);

  const filteredContacts = contacts.filter(contact => {
    const fullName = (contact.firstName + " " + contact.lastName).toLowerCase();
    return fullName.includes(searchTerm.toLowerCase());
  });

  if (loading) return <p>Loading contact Book...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>My Contact Book</h1>
  
      <input
  type="text"
  placeholder="Search contacts..."
  value={searchTerm}
  onChange={e => setSearchTerm(e.target.value)}
  style={{ marginBottom: "1rem" }}
  className="form-control"
/>
  
   
  
      {filteredContacts.length === 0 ? (
        <p>No matching contacts found..</p>
      ) : (
        <ul>
          {filteredContacts.map(c => (
           <li key={c.id}>
           <Link to={`/contact/${c.id}`}>
             {c.firstName} {c.lastName}
           </Link>
         </li>
          ))}
        </ul>
      )}
         {/* Botón para crear nuevo contacto */}
         <Link to="/new" className="btn btn-success" style={{ margin: "10px 0", display: "inline-block" }}>
       New Contact
      </Link>
    </div>
  );
  
};

export default ContactList;
