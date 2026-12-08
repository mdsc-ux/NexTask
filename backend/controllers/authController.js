import "dotenv/config";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import pool from "../config/postgres.js";
import authMiddleware from "../middlewares/authMiddleware.js";

// Cadastro de usuário
export async function register(req, res) {
    try {
        const { name, email, password } = req.body;

        // Verifica os campos obrigatórios
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Preencha todos os campos."
            });
        }

        // Padroniza os dados
        const userName = name.trim();
        const userEmail = email.trim().toLowerCase();

        if (!userName || !userEmail) {
            return res.status(400).json({
                message: "Nome e e-mail são obrigatórios."
            });
        }

        if (password.length < 5) {
            return res.status(400).json({
                message: "A senha deve ter pelo menos 5 caracteres."
            });
        }

        // Criptografa a senha
        const passwordHash = await bcrypt.hash(password, 10);

        // Salva o usuário no PostgreSQL
        const result = await pool.query(
            `INSERT INTO users (name, email, password_hash)
             VALUES ($1, $2, $3)
             RETURNING id, name, email, created_at`,
            [userName, userEmail, passwordHash]
        );

        return res.status(201).json({
            message: "Usuário cadastrado com sucesso!",
            user: result.rows[0]
        });

    } catch (error) {
        // Verifica se o e-mail já está cadastrado
        if (error.code === "23505") {
            return res.status(409).json({
                message: "Este e-mail já está cadastrado."
            });
        }

        console.error("Erro no cadastro:", error.message);

        return res.status(500).json({
            message: "Erro interno ao cadastrar usuário."
        });
    }
}

// Login de usuário
export async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Informe o e-mail e a senha."
            });
        }

        const userEmail = email.trim().toLowerCase();

        // Busca o usuário pelo e-mail
        const result = await pool.query(
            `SELECT id, name, email, password_hash
             FROM users
             WHERE email = $1`,
            [userEmail]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                message: "E-mail ou senha incorretos."
            });
        }

        const user = result.rows[0];

        // Compara a senha informada com o hash armazenado
        const passwordMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: "E-mail ou senha incorretos."
            });
        }

        // Gera o token JWT
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d"
            }
        );

        return res.status(200).json({
            message: "Login realizado com sucesso!",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Erro no login:", error.message);

        return res.status(500).json({
            message: "Erro interno ao realizar login."
        });
    }

    
}
