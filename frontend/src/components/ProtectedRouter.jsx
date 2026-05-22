// import React from "react";
// import { useSelector } from "react-redux";
// import { Navigate } from "react-router";

// const ProtectedRoute = ({ children }) => {
//   let { user } = useSelector((state) => state.auth);

//   if (!user) {
//     return <Navigate to="/" />;
//   }

//   return children;
// };

// export default ProtectedRoute;
import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

const ProtectedRoute = () => {
  let { user } = useSelector((state) => state.auth);

  if (!user) {
    return <Navigate to="/" />;
  }

  return <Outlet />;
};

export default ProtectedRoute;