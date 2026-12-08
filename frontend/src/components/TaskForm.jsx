
function TaskForm({
    title,
    setTitle,
    description,
    setDescription,
    priority,
    setPriority,
    category,
    setCategory,
    dueDate,
    setDueDate,
    editingTaskId,
    creatingTask,
    handleSaveTask,
    clearForm
}) {
    return (
        <>
            <h3>
                {editingTaskId ? "Editar tarefa" : "Nova tarefa"}
            </h3>

            <form
                onSubmit={handleSaveTask}
                className="task-form"
            >
                <div className="form-group">
                    <label htmlFor="title">Título</label>
                    <input
                        type="text"
                        id="title"
                        placeholder="Ex.: Estudar Java"
                        value={title}
                        onChange={(event) =>
                            setTitle(event.target.value)
                        }
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description">Descrição</label>
                    <textarea
                        id="description"
                        placeholder="Descreva sua tarefa"
                        value={description}
                        onChange={(event) =>
                            setDescription(event.target.value)
                        }
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="priority">Prioridade</label>
                    <select
                        id="priority"
                        value={priority}
                        onChange={(event) =>
                            setPriority(event.target.value)
                        }
                    >
                        <option value="low">Baixa</option>
                        <option value="medium">Média</option>
                        <option value="high">Alta</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="category">Categoria</label>
                    <input
                        type="text"
                        id="category"
                        placeholder="Ex.: Estudos"
                        value={category}
                        onChange={(event) =>
                            setCategory(event.target.value)
                        }
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="dueDate">Prazo</label>
                    <input
                        type="datetime-local"
                        id="dueDate"
                        value={dueDate}
                        onChange={(event) =>
                            setDueDate(event.target.value)
                        }
                    />
                </div>

                <button type="submit" disabled={creatingTask}>
                    {creatingTask
                        ? "Salvando..."
                        : editingTaskId
                            ? "Salvar alterações"
                            : "Cadastrar tarefa"}
                </button>

                {editingTaskId && (
                    <button
                        type="button"
                        className="cancel-button"
                        onClick={clearForm}
                    >
                        Cancelar edição
                    </button>
                )}
            </form>
        </>
    );
}

export default TaskForm;
