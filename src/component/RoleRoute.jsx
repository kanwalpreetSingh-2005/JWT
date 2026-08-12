import React from "react";

import {
  Navigate
} from "react-router-dom";

import {
  useSelector
} from "react-redux";

function RoleRoute({ children, role }) {

  const user = useSelector(
    (state) => state.auth.user
  );

  if (!user) {
    return (
      <Navigate
        to="/"
        replace
      />
    );
  }

  if (user.role !== role) {
    return (
      <Navigate
        to="/analytics"
        replace
      />
    );
  }

  return children;
}

export default RoleRoute;