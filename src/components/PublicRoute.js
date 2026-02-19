import { Navigate, Outlet } from "react-router-dom";

const PublicRoute = ({token, redirectTo = '/all-events'}) => {
    
    if (token) {
        return <Navigate to={redirectTo} />
    }
    return <Outlet />
}

export default PublicRoute