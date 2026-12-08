
import express from "express";

import {
    register,
    login
} from "../controllers/authController.js";

import authMiddleware from "../middlewares/authMiddleware.js";

// Cria um roteador do Express
const router = express.Router();

// Rota de cadastro
router.post("/register", register);

// Rota de login
router.post("/login", login);

// Rota de login
router.post("/login", login);

// Rota protegida para consultar o usuário autenticado
router.get("/me", authMiddleware, (req, res) => {
    res.status(200).json({
        message: "Usuário autenticado com sucesso!",
        user: req.user
    });
});

// Exporta as rotas
export default router;
