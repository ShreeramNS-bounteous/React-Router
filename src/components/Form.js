import React, { useState } from "react";
import { useNavigate } from "react-router";

const inputStyle = {
  width: "100%",
  marginBottom: "15px",
  padding: "0 30px",
};

const formStyle = {
  width: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

function Form() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target.value;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/");
  };
  return (
    <div
      style={{
        background: "white",
        display: "flex",
        height: "350px",
        width: "300px",
        flexDirection: "column",
        gap: "30px",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: "25px",
      }}
    >
      <h2 style={{ color: "black" }}>Login</h2>

      <form style={formStyle} onSubmit={handleSubmit}>
        <div style={inputStyle}>
          <input
            style={{ width: "100%", padding: "12px" }}
            type="email"
            placeholder="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div style={inputStyle}>
          <input
            style={{ width: "100%", padding: "12px" }}
            type="password"
            placeholder="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button
          style={{
            padding: "12px 24px",
            background: "black",
            color: "white",
            ouline: "0",
            border: "0",
            borderRadius: "25px",
            cursor: "pointer",
            marginTop: "20px",
          }}
          type="submit"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Form;
