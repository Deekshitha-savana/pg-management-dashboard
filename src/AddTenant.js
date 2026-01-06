import { useState } from "react";
import { db, auth } from "./firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";

function AddTenant() {
  const [tenant, setTenant] = useState({
    name: "",
    phone: "",
    room: "",
    bed: "",
    rent: ""
  });

  // Handle input change
  function handleChange(e) {
    setTenant({
      ...tenant,
      [e.target.name]: e.target.value
    });
  }

  // Submit tenant (OWNER-WISE + REAL-TIME)
  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const user = auth.currentUser;
      if (!user) {
        alert("Please login again");
        return;
      }

      // Rent due date → 5th of next month
      const today = new Date();
      const dueDate = new Date(
        today.getFullYear(),
        today.getMonth() + 1,
        5
      );

      await addDoc(collection(db, "tenants"), {
        name: tenant.name,
        phone: tenant.phone,
        room: tenant.room,
        bed: tenant.bed,
        rent: tenant.rent,
        ownerId: user.uid,                 // 🔑 OWNER LINK
        rentStatus: "unpaid",
        dueDate: Timestamp.fromDate(dueDate),
        createdAt: Timestamp.now()
      });

      alert("Tenant added successfully!");

      // Reset form
      setTenant({
        name: "",
        phone: "",
        room: "",
        bed: "",
        rent: ""
      });
    } catch (error) {
      console.error(error);
      alert("Failed to add tenant");
    }
  }

  return (
    <div style={{ marginTop: "30px" }}>
      <h3>Add Tenant</h3>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Tenant Name"
          value={tenant.name}
          onChange={handleChange}
          required
        />

        <input
          name="phone"
          placeholder="Phone Number"
          value={tenant.phone}
          onChange={handleChange}
          required
        />

        <input
          name="room"
          placeholder="Room Number"
          value={tenant.room}
          onChange={handleChange}
          required
        />

        <input
          name="bed"
          placeholder="Bed Number"
          value={tenant.bed}
          onChange={handleChange}
          required
        />

        <input
          name="rent"
          placeholder="Monthly Rent"
          value={tenant.rent}
          onChange={handleChange}
          required
        />

        <button type="submit">Add Tenant</button>
      </form>
    </div>
  );
}

export default AddTenant;
