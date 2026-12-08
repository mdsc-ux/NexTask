
import axios from "axios";

// Configuração central da API do NexTask
const api = axios.create({
    baseURL: "http://localhost:3000/api",
    headers: {
        "Content-Type": "application/json"
    }
});

// Intercepta as requisições antes de enviá-las
api.interceptors.request.use((config) => {

    // Recupera o token armazenado
    const token = localStorage.getItem("token");

    // Adiciona o token ao cabeçalho da requisição
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default api;
