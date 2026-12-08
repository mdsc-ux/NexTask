
import api from "./api";

// Realiza o cadastro de usuário
export async function registerUser(userData) {
    const response = await api.post("/auth/register", userData);

    return response.data;
}

// Realiza o login
export async function loginUser(credentials) {
    const response = await api.post("/auth/login", credentials);

    return response.data;
}

// Encerra a sessão do usuário
export function logoutUser() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
}

// Recupera os dados do usuário armazenados
export function getCurrentUser() {
    const user = localStorage.getItem("user");

    return user ? JSON.parse(user) : null;
}
