import React, {
  useEffect,
  useState
} from "react";

import {
  useDispatch,
  useSelector
} from "react-redux";

import {
  useNavigate
} from "react-router-dom";

import API from "../api/axios";

import {
  logout
} from "../features/auth/authSlice";

function Analytics() {

  const [message, setMessage] = useState("");

  const [profile, setProfile] = useState(null);

  const user = useSelector(
    (state) => state.auth.user
  );

  const dispatch = useDispatch();

  const navigate = useNavigate();

  useEffect(() => {

    const getProfile = async () => {

      try {

        const response = await API.get(
          "/profile"
        );

        setMessage(
          response.data.message
        );

        setProfile(
          response.data.user
        );

      } catch (error) {

        console.log(error);

        dispatch(logout());

        navigate("/");

      }
    };

    getProfile();

  }, [dispatch, navigate]);

  const handleLogout = () => {

    dispatch(logout());

    navigate("/");

  };

  return (
    <div className="dashboard">

      <div className="dashboard-card">

        <h1>
          JWT Protected Dashboard
        </h1>

        <div className="success">
          🔐 {message}
        </div>

        <h2>
          Welcome, {user?.username}
        </h2>

        <div className="user-info">

          <p>
            <strong>User ID:</strong>
            {" "}{profile?.id}
          </p>

          <p>
            <strong>Username:</strong>
            {" "}{profile?.username}
          </p>

          <p>
            <strong>Role:</strong>
            {" "}{profile?.role}
          </p>

        </div>

        <div className="jwt-status">

          <h3>
            Authentication Status
          </h3>

          <p>
            ✅ JWT Token is valid
          </p>

          <p>
            ✅ Protected API accessed
          </p>

          <p>
            ✅ User is authenticated
          </p>

        </div>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default Analytics;