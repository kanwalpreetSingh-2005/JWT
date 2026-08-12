import React, { useState } from "react";

import {
  useDispatch
} from "react-redux";

import {
  useNavigate
} from "react-router-dom";

import API from "../api/axios";

import {
  login
} from "../features/auth/authSlice";

function Login() {

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const handleLogin = async (e) => {

    e.preventDefault();

    setError("");

    try {

      const response = await API.post(
        "/login",
        {
          username,
          password
        }
      );

      dispatch(
        login({
          token: response.data.token,
          user: response.data.user
        })
      );

      navigate("/analytics");

    } catch (error) {

      setError(
        error.response?.data?.message ||
        "Login failed"
      );
    }
  };

  return (
    <div className="login-container">

      <form
        className="login-form"
        onSubmit={handleLogin}
      >

        <h1>JWT Authentication</h1>

        <p className="subtitle">
          Secure Login System
        </p>

        <label>
          Username
        </label>

        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
        />

        <label>
          Password
        </label>

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        {error && (
          <p className="error">
            {error}
          </p>
        )}

        <button type="submit">
          Login
        </button>

        <div className="demo-login">

          <p>
            <strong>Admin:</strong>
            {" "}admin / admin123
          </p>

          <p>
            <strong>Student:</strong>
            {" "}student / student123
          </p>

        </div>

      </form>

    </div>
  );
}

export default Login;