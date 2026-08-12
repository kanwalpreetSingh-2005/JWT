import React from "react";
import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import Analytics from "./pages/Analytics";
import Calender from "./pages/Calender";
import Compose from "./pages/Compose";

import ProtectedRoute from "./component/ProtectedRoute";
import RoleRoute from "./component/RoleRoute";

function App() {
  return (
    <Routes>

      {/* Public Login Page */}
      <Route
        path="/"
        element={<Login />}
      />

      {/* Protected Dashboard */}
      <Route
        path="/analytics"
        element={
          <ProtectedRoute>
            <Analytics />
          </ProtectedRoute>
        }
      />

      {/* Protected Calendar */}
      <Route
        path="/calendar"
        element={
          <ProtectedRoute>
            <Calender />
          </ProtectedRoute>
        }
      />

      {/* Protected Compose */}
      <Route
        path="/compose"
        element={
          <ProtectedRoute>
            <Compose />
          </ProtectedRoute>
        }
      />

      {/* Admin Only */}
      <Route
        path="/admin"
        element={
          <RoleRoute role="admin">
            <div style={{ padding: "30px" }}>
              <h1>Admin Panel</h1>
              <p>
                Only admin users can access this page.
              </p>
            </div>
          </RoleRoute>
        }
      />

      {/* Any unknown URL */}
      <Route
        path="*"
        element={
          <Navigate
            to="/"
            replace
          />
        }
      />

    </Routes>
  );
}

export default App;