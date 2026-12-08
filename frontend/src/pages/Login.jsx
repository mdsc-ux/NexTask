
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {

    // Armazena os dados do formulário
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // Armazena mensagens de retorno
    const [message, setMessage] = useState("");

    // Permite navegar entre as páginas
    const navigate = useNavigate();

    // Envia os dados para o backend
    async function handleLogin(event) {
        event.preventDefault();

        setMessage("Verificando seus dados...");

        try {
            const response = await api.post("/auth/login", {
                email,
                password
            });

            // Armazena o token de autenticação
            localStorage.setItem("token", response.data.token);

            // Armazena os dados do usuário
            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            setMessage("Login realizado com sucesso!");

            // Redireciona para o Dashboard
            navigate("/dashboard");

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "E-mail ou senha incorretos."
            );
        }
    }

    return (
        <div className="login-container">
            <div className="login-card">
                <h1>NexTask</h1>
                <p>Entre na sua conta</p>

                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label htmlFor="email">E-mail</label>
                        <input
                            type="email"
                            id="email"
                            placeholder="Digite seu e-mail"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Senha</label>
                        <input
                            type="password"
                            id="password"
                            placeholder="Digite sua senha"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                        />
                    </div>

                    <button type="submit">Entrar</button>
                </form>

                {message && <p>{message}</p>}

                <p className="register-link">
                    Ainda não possui uma conta?
                    <Link to="/register"> Cadastre-se</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
