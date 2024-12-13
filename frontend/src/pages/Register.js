import { useState } from "react";
import { api } from "../api";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "applicant", // default role
  });
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/register", formData);
      console.log("res", res);
      alert("Registration successful!");
      navigate("/login");
    } catch (error) {
      console.error("Registration failed:", error);
      alert("Failed to register. Please try again.");
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Name"
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
        />

        {/* Role selection */}
        <label>
          <input
            type="radio"
            value="applicant"
            checked={formData.role === "applicant"}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          />
          Applicant
        </label>
        <label>
          <input
            type="radio"
            value="company"
            checked={formData.role === "company"}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          />
          Company
        </label>

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
