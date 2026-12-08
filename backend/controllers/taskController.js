
import { getDB } from "../config/mongodb.js";
import { ObjectId } from "mongodb";
import { randomUUID } from "node:crypto";

// Cadastro de tarefa
export async function createTask(req, res) {
    try {
        const {
            title,
            description,
            priority,
            category,
            dueDate
        } = req.body;

        // Verifica o título
        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "O título da tarefa é obrigatório."
            });
        }

        // Verifica a prioridade
        const validPriorities = ["low", "medium", "high"];

        if (priority && !validPriorities.includes(priority)) {
            return res.status(400).json({
                message: "Prioridade inválida."
            });
        }

        // Verifica a data de conclusão
        let parsedDueDate = null;

        if (dueDate) {
            parsedDueDate = new Date(dueDate);

            if (Number.isNaN(parsedDueDate.getTime())) {
                return res.status(400).json({
                    message: "Data de prazo inválida."
                });
            }
        }

        // Obtém a coleção de tarefas
        const db = getDB();
        const tasksCollection = db.collection("tasks");

        // Monta o documento da tarefa
        const newTask = {
            userId: req.user.id,
            title: title.trim(),
            description: description?.trim() || "",
            priority: priority || "medium",
            status: "pending",
            category: category?.trim() || "",
            dueDate: parsedDueDate,
            subtasks: [],
            createdAt: new Date(),
            updatedAt: new Date()
        };

        // Salva a tarefa no MongoDB
        const result = await tasksCollection.insertOne(newTask);

        return res.status(201).json({
            message: "Tarefa cadastrada com sucesso!",
            task: {
                ...newTask,
                _id: result.insertedId
            }
        });

    } catch (error) {
        console.error("Erro ao cadastrar tarefa:", error.message);

        return res.status(500).json({
            message: "Erro interno ao cadastrar tarefa."
        });
    }
}

// Listagem das tarefas do usuário
export async function getTasks(req, res) {
    try {
        const db = getDB();

     const tasks = await db.collection("tasks")
    .find({ userId: req.user.id })
    .sort({ createdAt: -1 })
    .toArray();

// Calcula o progresso de cada tarefa
const tasksWithProgress = tasks.map(task => {

    const totalSubtasks = task.subtasks.length;

    const completedSubtasks = task.subtasks.filter(
        subtask => subtask.status === "completed"
    ).length;

    const percentage = totalSubtasks === 0
        ? 0
        : Math.round((completedSubtasks / totalSubtasks) * 100);

   // Verifica se a tarefa está atrasada
const isOverdue =
    task.dueDate !== null &&
    task.dueDate < new Date() &&
    task.status !== "completed";

return {
    ...task,

    isOverdue,

    progress: {
        totalSubtasks,
        completedSubtasks,
        percentage
    }
};
});

return res.status(200).json({
    message: "Tarefas consultadas com sucesso!",
    total: tasksWithProgress.length,
    tasks: tasksWithProgress
});

    } catch (error) {
        console.error("Erro ao listar tarefas:", error.message);

        return res.status(500).json({
            message: "Erro interno ao consultar tarefas."
        });
    }

}

// Atualização de uma tarefa
export async function updateTask(req, res) {
    try {
        const { id } = req.params;

        const {
            title,
            description,
            priority,
            category,
            dueDate
        } = req.body;

        // Verifica se o ID é válido
        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "ID da tarefa inválido."
            });
        }

        // Verifica a prioridade
        const validPriorities = ["low", "medium", "high"];

        if (
            priority !== undefined &&
            !validPriorities.includes(priority)
        ) {
            return res.status(400).json({
                message: "Prioridade inválida."
            });
        }

        // Prepara os campos que serão atualizados
        const updateData = {};

        if (title !== undefined) {
            if (typeof title !== "string" || !title.trim()) {
                return res.status(400).json({
                    message: "O título não pode ficar vazio."
                });
            }

            updateData.title = title.trim();
        }

        if (description !== undefined) {
            updateData.description = description;
        }

        if (priority !== undefined) {
            updateData.priority = priority;
        }

        if (category !== undefined) {
            updateData.category = category;
        }

        if (dueDate !== undefined) {
            if (dueDate === null || dueDate === "") {
                updateData.dueDate = null;
            } else {
                const parsedDueDate = new Date(dueDate);

                if (Number.isNaN(parsedDueDate.getTime())) {
                    return res.status(400).json({
                        message: "Data de prazo inválida."
                    });
                }

                updateData.dueDate = parsedDueDate;
            }
        }

        // Verifica se existe algum campo para atualizar
        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                message: "Nenhum dado informado para atualização."
            });
        }

        updateData.updatedAt = new Date();

        const db = getDB();

        // Atualiza somente uma tarefa pertencente ao usuário
        const result = await db.collection("tasks").findOneAndUpdate(
            {
                _id: new ObjectId(id),
                userId: req.user.id
            },
            {
                $set: updateData
            },
            {
                returnDocument: "after"
            }
        );

        if (!result) {
            return res.status(404).json({
                message: "Tarefa não encontrada."
            });
        }

        return res.status(200).json({
            message: "Tarefa atualizada com sucesso!",
            task: result
        });

    } catch (error) {
        console.error("Erro ao atualizar tarefa:", error.message);

        return res.status(500).json({
            message: "Erro interno ao atualizar tarefa."
        });
    }
}
// Atualização do status de uma tarefa
export async function updateTaskStatus(req, res) {
    try {
        const { id } = req.params;
        const { status } = req.body;

        // Verifica se o ID é válido
        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "ID da tarefa inválido."
            });
        }

        // Verifica se o status é permitido
        const validStatuses = [
            "pending",
            "in_progress",
            "completed"
        ];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                message: "Status inválido."
            });
        }

        const db = getDB();

        // Atualiza o status da tarefa
        const result = await db.collection("tasks").findOneAndUpdate(
            {
                _id: new ObjectId(id),
                userId: req.user.id
            },
            {
                $set: {
                    status: status,
                    updatedAt: new Date()
                }
            },
            {
                returnDocument: "after"
            }
        );

        if (!result) {
            return res.status(404).json({
                message: "Tarefa não encontrada."
            });
        }

        return res.status(200).json({
            message: "Status atualizado com sucesso!",
            task: result
        });

    } catch (error) {
        console.error("Erro ao atualizar status:", error.message);

        return res.status(500).json({
            message: "Erro interno ao atualizar status."
        });
    }
}


// Exclusão de uma tarefa
export async function deleteTask(req, res) {
    try {
        const { id } = req.params;

        // Verifica se o ID é válido
        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "ID da tarefa inválido."
            });
        }

        const db = getDB();

        // Exclui somente uma tarefa pertencente ao usuário
        const result = await db.collection("tasks").deleteOne({
            _id: new ObjectId(id),
            userId: req.user.id
        });

        // Verifica se a tarefa foi encontrada
        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: "Tarefa não encontrada."
            });
        }

        return res.status(200).json({
            message: "Tarefa excluída com sucesso!"
        });

    } catch (error) {
        console.error("Erro ao excluir tarefa:", error.message);

        return res.status(500).json({
            message: "Erro interno ao excluir tarefa."
        });
    }
}



// Cadastro de subtarefa
export async function createSubtask(req, res) {
    try {
        const { id } = req.params;
        const { title } = req.body;

        // Verifica se o ID da tarefa principal é válido
        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "ID da tarefa inválido."
            });
        }

        // Verifica o título da subtarefa
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                message: "O título da subtarefa é obrigatório."
            });
        }

        const db = getDB();
        const newSubtask = {
            id: randomUUID(),
            title: title.trim(),
            status: "pending",
            createdAt: new Date(),
            updatedAt: new Date()
        };

        // Adiciona a subtarefa dentro da tarefa principal
        const result = await db.collection("tasks").updateOne(
            {
                _id: new ObjectId(id),
                userId: req.user.id
            },
            {
                $push: {
                    subtasks: newSubtask
                },
                $set: {
                    updatedAt: new Date()
                }
            }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "Tarefa principal não encontrada."
            });
        }

        return res.status(201).json({
            message: "Subtarefa cadastrada com sucesso!",
            subtask: newSubtask
        });

    } catch (error) {
        console.error("Erro ao cadastrar subtarefa:", error.message);

        return res.status(500).json({
            message: "Erro interno ao cadastrar subtarefa."
        });
    }
}


 // Atualização do status de uma subtarefa
export async function updateSubtaskStatus(req, res) {
    try {
        const { id, subtaskId } = req.params;
        const { status } = req.body;

        // Verifica os identificadores
        if (
            !ObjectId.isValid(id) ||
            typeof subtaskId !== "string" ||
            !subtaskId.trim()
        ) {
            return res.status(400).json({
                message: "Identificador inválido."
            });
        }

        // Verifica o status informado
        const validStatuses = [
            "pending",
            "in_progress",
            "completed"
        ];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                message: "Status inválido."
            });
        }

        const db = getDB();

        // Atualiza somente a subtarefa selecionada
        const result = await db.collection("tasks").updateOne(
            {
                _id: new ObjectId(id),
                userId: req.user.id,
                "subtasks.id": subtaskId
            },
            {
                $set: {
                    "subtasks.$.status": status,
                    "subtasks.$.updatedAt": new Date(),
                    updatedAt: new Date()
                }
            }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "Tarefa principal ou subtarefa não encontrada."
            });
        }

        return res.status(200).json({
            message: "Status da subtarefa atualizado com sucesso!"
        });

    } catch (error) {
        console.error("Erro ao atualizar subtarefa:", error.message);

        return res.status(500).json({
            message: "Erro interno ao atualizar subtarefa."
        });
    }
}

// Edição de uma subtarefa
export async function updateSubtask(req, res) {
    try {
        const { id, subtaskId } = req.params;
        const { title } = req.body;

        // Verifica os identificadores
        if (
            !ObjectId.isValid(id) ||
            typeof subtaskId !== "string" ||
            !subtaskId.trim()
        ) {
            return res.status(400).json({
                message: "Identificador inválido."
            });
        }

        // Verifica o título
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                message: "O título da subtarefa é obrigatório."
            });
        }

        const db = getDB();

        // Atualiza o título da subtarefa selecionada
        const result = await db.collection("tasks").updateOne(
            {
                _id: new ObjectId(id),
                userId: req.user.id,
                "subtasks.id": subtaskId
            },
            {
                $set: {
                    "subtasks.$.title": title.trim(),
                    "subtasks.$.updatedAt": new Date(),
                    updatedAt: new Date()
                }
            }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "Tarefa principal ou subtarefa não encontrada."
            });
        }

        return res.status(200).json({
            message: "Subtarefa atualizada com sucesso!"
        });

    } catch (error) {
        console.error("Erro ao editar subtarefa:", error.message);

        return res.status(500).json({
            message: "Erro interno ao editar subtarefa."
        });
    }
}


 // Exclusão de uma subtarefa
export async function deleteSubtask(req, res) {
    try {
        const { id, subtaskId } = req.params;

        // Verifica os identificadores
        if (
            !ObjectId.isValid(id) ||
            typeof subtaskId !== "string" ||
            !subtaskId.trim()
        ) {
            return res.status(400).json({
                message: "Identificador inválido."
            });
        }

        const db = getDB();

        // Remove somente a subtarefa selecionada
        const result = await db.collection("tasks").updateOne(
            {
                _id: new ObjectId(id),
                userId: req.user.id
            },
            {
                $pull: {
                    subtasks: {
                        id: subtaskId
                    }
                },
                $set: {
                    updatedAt: new Date()
                }
            }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "Tarefa principal não encontrada."
            });
        }

        if (result.modifiedCount === 0) {
            return res.status(404).json({
                message: "Subtarefa não encontrada."
            });
        }

        return res.status(200).json({
            message: "Subtarefa excluída com sucesso!"
        });

    } catch (error) {
        console.error("Erro ao excluir subtarefa:", error.message);

        return res.status(500).json({
            message: "Erro interno ao excluir subtarefa."
        });
    }
}
