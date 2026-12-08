
import express from "express";

import {
    createTask,
    getTasks,
    updateTask,
    updateTaskStatus,
    deleteTask,
    createSubtask,
    updateSubtaskStatus,
    updateSubtask,
    deleteSubtask
} from "../controllers/taskController.js";

import authMiddleware from "../middlewares/authMiddleware.js";

// Cria um roteador do Express
const router = express.Router();

// Todas as rotas deste arquivo exigem autenticação
router.use(authMiddleware);

// Rotas do Sistema
router.post("/", createTask);
router.get("/", getTasks);
router.put("/:id", updateTask);
router.patch("/:id/status", updateTaskStatus);
router.delete("/:id", deleteTask);
router.post("/:id/subtasks", createSubtask);
router.patch("/:id/subtasks/:subtaskId/status", updateSubtaskStatus);
router.put("/:id/subtasks/:subtaskId", updateSubtask);
router.delete("/:id/subtasks/:subtaskId", deleteSubtask);
// Exporta as rotas
export default router;
