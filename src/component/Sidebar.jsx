import React from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

import {
  useDispatch,
  useSelector
} from "react-redux";

import {
  logout
} from "../features/auth/authSlice";

function Sidebar() {

  const user = useSelector(
    (state) => state.auth.user
  );

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const handleLogout = () => {

    dispatch(logout());

    navigate("/");

  };

  return (
    <div className="sidebar">

      <h2>
        JWT APP
      </h2>

      <p>
        User: {user?.username}
      </p>

      <p>
        Role: {user?.role}
      </p>

      <hr />

      <Link to="/analytics">
        Dashboard
      </Link>

      <Link to="/calendar">
        Calendar
      </Link>

      <Link to="/compose">
        Compose
      </Link>

      {user?.role === "admin" && (
        <Link to="/admin">
          Admin
        </Link>
      )}

      <button
        onClick={handleLogout}
      >
        Logout
      </button>

    </div>
  );
}

export default Sidebar;