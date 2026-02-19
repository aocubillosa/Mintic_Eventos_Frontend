import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = ({token, redirectTo = '/login'}) => {
    
    if (!token) {
        return <Navigate to={redirectTo} />
    }
    return <Outlet />
}

export default PrivateRoute