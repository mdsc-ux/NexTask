
import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Register() {

    // Armazena os dados do formulário
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // Armazena mensagens de retorno
    const [message, setMessage] = useState("");

    // Envia os dados para o backend
    async function handleRegister(event) {
        event.preventDefault();

        setMessage("Realizando cadastro...");

        try {
            const response = await api.post("/auth/register", {
                name,
                email,
                password
            });

            setMessage(
                response.data.message || "Cadastro realizado com sucesso!"
            );

            setName("");
            setEmail("");
            setPassword("");

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Não foi possível realizar o cadastro."
            );
        }
    }

    return (
        <div className="login-container">

            <div className="login-card">

                <h1>NexTask</h1>

                <p>Crie sua conta</p>

                <form onSubmit={handleRegister}>
                    <div className="form-group">
                        <label htmlFor="name">
                            Nome
                        </label>

                        <input
                            type="text"
                            id="name"
                            placeholder="Digite seu nome"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">
                            E-mail
                        </label>

                        <input
                            type="email"
                            id="email"
                            placeholder="Digite seu e-mail"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">
                            Senha
                        </label>

                        <input
                            type="password"
                            id="password"
                            placeholder="Crie uma senha"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                        />
                    </div>

                    <button type="submit">
                        Cadastrar
                    </button>
                </form>

                {message && <p>{message}</p>}

                <p className="register-link">
                    Já possui uma conta?
                    <Link to="/"> Fazer login</Link>
                </p>

            </div>

        </div>
    );
}

export default Register;
