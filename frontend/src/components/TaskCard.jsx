
function TaskCard({
    task,
    handleEditTask,
    handleDeleteTask,
    handleUpdateStatus,
    handleCreateSubtask,
    handleUpdateSubtaskStatus,
    handleEditSubtask,
    handleDeleteSubtask,
    subtaskTitle,
    setSubtaskTitle,
    getPriorityLabel,
    getStatusLabel
}) {
    const subtasks = task.subtasks || [];

    const completedSubtasks = subtasks.filter(
        (subtask) => subtask.status === "completed"
    ).length;

    const progress = subtasks.length > 0
        ? Math.round((completedSubtasks / subtasks.length) * 100)
        : 0;

    return (
        <div className="task-card" key={task._id}>
            <div className="task-card-header">
                <h3>{task.title}</h3>

                <span className={`priority-badge priority-${task.priority}`}>
                    {getPriorityLabel(task.priority)}
                </span>
            </div>

            <div className="task-badges">
                <span className={`status-badge status-${task.status}`}>
                    {getStatusLabel(task.status)}
                </span>

                {task.isOverdue && (
                    <span className="overdue-badge">
                        Atrasada
                    </span>
                )}
            </div>

            <p>{task.description || "Sem descrição"}</p>

            <p>
                Categoria: {task.category || "Sem categoria"}
            </p>

            {task.dueDate && (
                <p>
                    Prazo: {new Date(task.dueDate).toLocaleString("pt-BR")}
                </p>
            )}

            <div className="task-actions">
                <label>Alterar status:</label>

                <select
                    value={task.status}
                    onChange={(event) =>
                        handleUpdateStatus(task._id, event.target.value)
                    }
                >
                    <option value="pending">Pendente</option>
                    <option value="in_progress">Em andamento</option>
                    <option value="completed">Concluída</option>
                </select>

                <button
                    type="button"
                    onClick={() => handleEditTask(task)}
                >
                    Editar
                </button>

                <button
                    type="button"
                    onClick={() => handleDeleteTask(task._id)}
                >
                    Excluir
                </button>
            </div>

            <div className="subtasks-section">
                <h4>Subtarefas</h4>

                <p>
                    Progresso: {completedSubtasks}/{subtasks.length} concluídas
                </p>

                <div className="progress-bar">
                    <div
                        className="progress-bar-fill"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                <form
                    onSubmit={(event) =>
                        handleCreateSubtask(event, task._id)
                    }
                    className="subtask-form"
                >
                    <input
                        type="text"
                        placeholder="Nova subtarefa..."
                        value={subtaskTitle}
                        onChange={(event) =>
                            setSubtaskTitle(task._id, event.target.value)
                        }
                        required
                    />

                    <button type="submit">
                        Adicionar
                    </button>
                </form>

                {subtasks.map((subtask) => (
                    <div
                        className="subtask-card"
                        key={subtask.id}
                    >
                        <span>{subtask.title}</span>

                        <span className={`status-badge status-${subtask.status}`}>
                            {getStatusLabel(subtask.status)}
                        </span>

                        <select
                            value={subtask.status}
                            onChange={(event) =>
                                handleUpdateSubtaskStatus(
                                    task._id,
                                    subtask.id,
                                    event.target.value
                                )
                            }
                        >
                            <option value="pending">Pendente</option>
                            <option value="in_progress">Em andamento</option>
                            <option value="completed">Concluída</option>
                        </select>

                        <button
                            type="button"
                            onClick={() => handleEditSubtask(task._id, subtask)}
                        >
                            Editar
                        </button>

                        <button
                            type="button"
                            onClick={() =>
                                handleDeleteSubtask(task._id, subtask.id)
                            }
                        >
                            Excluir
                        </button>
                    </div>
                ))}

                {subtasks.length === 0 && (
                    <p>Nenhuma subtarefa cadastrada.</p>
                )}
            </div>
        </div>
    );
}

export default TaskCard;
