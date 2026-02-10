import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [form, setForm] = useState({
    email: "",
    username: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api.post("auth/signup/", form);
      navigate("/");
    } catch (err) {
      if (err.response?.data) {
        setError(
          err.response.data.username?.[0] ||
          err.response.data.email?.[0] ||
          "Signup failed"
        );
      }
    }
  };

  return (
    <div className="container mt-5 col-md-4">
      <h3 className="mb-3">Signup</h3>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          name="email"
          placeholder="Email"
          required
          onChange={handleChange}
        />
        <input
          className="form-control mb-2"
          name="username"
          placeholder="Username"
          required
          onChange={handleChange}
        />
        <input
          className="form-control mb-2"
          type="password"
          name="password"
          placeholder="Password"
          required
          onChange={handleChange}
        />
        <button className="btn btn-success w-100">Signup</button>
      </form>
    </div>
  );
}

export default Signup;
