import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    address1: "",
    address2: "",
    city: "",
    province: "",
    postalCode: "",
    agree: false,
  });

  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedData({ ...formData });
  };

  return (
    <div className="container">
      <h2>Data Entry Form</h2>
      <form className="entry-form" onSubmit={handleSubmit}>
        <div className="row">
          <label>Email</label>
          <input
            name="email"
            type="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="row">
          <label>Name</label>
          <input
            name="name"
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="row">
          <label>Address</label>
          <input
            name="address1"
            type="text"
            placeholder="1234 Main St"
            value={formData.address1}
            onChange={handleChange}
          />
        </div>

        <div className="row">
          <label>Address 2</label>
          <input
            name="address2"
            type="text"
            placeholder="Apartment, studio, or floor"
            value={formData.address2}
            onChange={handleChange}
          />
        </div>

        <div className="row">
          <label>City</label>
          <input
            name="city"
            type="text"
            value={formData.city}
            onChange={handleChange}
          />
        </div>

        <div className="row">
          <label>Province</label>
          <select
            name="province"
            value={formData.province}
            onChange={handleChange}
          >
            <option value="">Choose...</option>
            <option>Alberta</option>
            <option>British Columbia</option>
            <option>Manitoba</option>
            <option>New Brunswick</option>
            <option>Newfoundland and Labrador</option>
            <option>Nova Scotia</option>
            <option>Ontario</option>
            <option>Prince Edward Island</option>
            <option>Quebec</option>
            <option>Saskatchewan</option>
          </select>
        </div>

        <div className="row">
          <label>Postal Code</label>
          <input
            name="postalCode"
            type="text"
            value={formData.postalCode}
            onChange={handleChange}
          />
        </div>

        <div className="row checkbox">
          <label>
            <input
              name="agree"
              type="checkbox"
              checked={formData.agree}
              onChange={handleChange}
            />
            Agree Terms & Conditions?
          </label>
        </div>

        <button type="submit">Submit</button>
      </form>

      {submittedData && (
        <div className="output">
          <h3>Submitted Data</h3>
          <p><b>Email:</b> {submittedData.email}</p>
          <p><b>Name:</b> {submittedData.name}</p>
          <p><b>Address:</b> {submittedData.address1}</p>
          <p><b>Address 2:</b> {submittedData.address2}</p>
          <p><b>City:</b> {submittedData.city}</p>
          <p><b>Province:</b> {submittedData.province}</p>
          <p><b>Postal Code:</b> {submittedData.postalCode}</p>
          <p><b>Agreed:</b> {submittedData.agree ? "Yes" : "No"}</p>
        </div>
      )}
    </div>
  );
}

export default App;
