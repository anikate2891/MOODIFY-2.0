import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/authContext.jsx";

const ProtectedRouter = ({ children }) => {
    const { user } = useContext(AuthContext);
    return user ? children : <Navigate to="/login" /> 
}

export default ProtectedRouter;