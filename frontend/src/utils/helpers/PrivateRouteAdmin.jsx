import { Navigate, Outlet } from "react-router";

const PrivateRouteAdmin = () => {
  const auth = localStorage.getItem("auth");
  const user = auth ? JSON.parse(auth) : null;
  const isAdmin = user && (user.role === "admin" || user.role === "superAdmin");
  return isAdmin ? <Outlet /> : <Navigate to="/" />;
};

export default PrivateRouteAdmin;
