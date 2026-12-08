
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {

    // Verifica se existe um token armazenado
    const token = localStorage.getItem("token");

    // Se não existir token, retorna para o login
    if (!token) {
        return <Navigate to="/" replace />;
    }

    // Se existir token, permite acessar a página
    return <Outlet />;
}

export default ProtectedRoute;
