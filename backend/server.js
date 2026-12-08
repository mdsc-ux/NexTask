
import cors from "cors";
import express from "express";
import pool from "./config/postgres.js";
import { connectMongoDB } from "./config/mongodb.js";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";

// Inicializa o Express
const app = express();

// Define a porta do servidor
const PORT = 3000;

// Permite receber dados no formato JSON
app.use(express.json());

// Permite comunicação entre frontend e backend
app.use(cors({
    origin: "http://localhost:5173"
}));

// Registra as rotas de autenticação
app.use("/api/auth", authRoutes);

// Rotas de gerenciamento de tarefas
app.use("/api/tasks", taskRoutes);

// Rota principal
app.get("/", (req, res) => {
    res.send("Bem-vindo ao NexTask!");
});

// Rota para testar o PostgreSQL
app.get("/db-test", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");

        res.json({
            message: "Conexão com PostgreSQL realizada com sucesso!",
            time: result.rows[0].now
        });

    } catch (error) {
        console.error("Erro ao conectar ao PostgreSQL:", error.message);

        res.status(500).json({
            message: "Não foi possível conectar ao PostgreSQL."
        });
    }
});

// Inicializa o servidor e conecta aos bancos
async function startServer() {
    try {
        // Testa a conexão com PostgreSQL
        await pool.query("SELECT NOW()");
        console.log("PostgreSQL conectado com sucesso!");

        // Conecta ao MongoDB
        await connectMongoDB();

        // Inicia o servidor Express
        app.listen(PORT, () => {
            console.log(`Servidor rodando em http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Erro ao iniciar o NexTask:", error.message);
    }
}

// Executa a inicialização
startServer();
