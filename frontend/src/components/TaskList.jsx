
import TaskCard from "./TaskCard";

function TaskList({
    loading,
    tasks,
    filteredTasks,
    handleEditTask,
    handleDeleteTask,
    handleUpdateStatus,
    handleCreateSubtask,
    handleUpdateSubtaskStatus,
    handleEditSubtask,
    handleDeleteSubtask,
    subtaskTitles,
    setSubtaskTitles,
    getPriorityLabel,
    getStatusLabel
}) {
    function handleSubtaskTitleChange(taskId, value) {
        setSubtaskTitles((previous) => ({
            ...previous,
            [taskId]: value
        }));
    }

    if (loading) {
        return <p>Carregando tarefas...</p>;
    }

    if (tasks.length === 0) {
        return <p>Você ainda não possui tarefas cadastradas.</p>;
    }

    if (filteredTasks.length === 0) {
        return (
            <p>
                Nenhuma tarefa encontrada com os filtros selecionados.
            </p>
        );
    }

    return (
        <div className="tasks-list">
            {filteredTasks.map((task) => (
                <TaskCard
                    key={task._id}
                    task={task}
                    handleEditTask={handleEditTask}
                    handleDeleteTask={handleDeleteTask}
                    handleUpdateStatus={handleUpdateStatus}
                    handleCreateSubtask={handleCreateSubtask}
                    handleUpdateSubtaskStatus={handleUpdateSubtaskStatus}
                    handleEditSubtask={handleEditSubtask}
                    handleDeleteSubtask={handleDeleteSubtask}
                    subtaskTitle={subtaskTitles[task._id] || ""}
                    setSubtaskTitle={handleSubtaskTitleChange}
                    getPriorityLabel={getPriorityLabel}
                    getStatusLabel={getStatusLabel}
                />
            ))}
        </div>
    );
}

export default TaskList;
