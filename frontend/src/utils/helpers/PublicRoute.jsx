import { Navigate, Outlet } from "react-router";

const PublicRoute = () => {
    const user = localStorage.getItem("auth")
    return user ? <Navigate to="/"/> : <Outlet/>
}

export default PublicRoute;