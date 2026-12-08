
import { useEffect, useState } from "react";
import { useNavigate, useLocation, NavLink } from "react-router-dom";

import { logoutUser } from "../services/authService";
import api from "../services/api";

import DashboardSummary from "../components/DashboardSummary";
import TaskForm from "../components/TaskForm";
import TaskFilters from "../components/TaskFilters";
import TaskList from "../components/TaskList";

function Dashboard() {
    const navigate = useNavigate();
    const location = useLocation();

    const user = JSON.parse(localStorage.getItem("user"));

    const currentPage = location.pathname;

    const pageTitles = {
        "/dashboard": "Painel",
        "/tasks": "Minhas tarefas",
        "/categories": "Categorias"
    };

    const pageTitle = pageTitles[currentPage] || "Painel";

    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [creatingTask, setCreatingTask] = useState(false);

    // Dados do formulário
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("medium");
    const [category, setCategory] = useState("");
    const [dueDate, setDueDate] = useState("");

    const [editingTaskId, setEditingTaskId] = useState(null);
    const [subtaskTitles, setSubtaskTitles] = useState({});

    // Pesquisa e filtros
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [priorityFilter, setPriorityFilter] = useState("all");
    const [overdueOnly, setOverdueOnly] = useState(false);

    // Indicadores
    const totalTasks = tasks.length;

    const pendingTasks = tasks.filter(
        (task) => task.status === "pending"
    ).length;

    const inProgressTasks = tasks.filter(
        (task) => task.status === "in_progress"
    ).length;

    const completedTasks = tasks.filter(
        (task) => task.status === "completed"
    ).length;

    const overdueTasks = tasks.filter((task) => {
        if (!task.dueDate || task.status === "completed") {
            return false;
        }

        return new Date(task.dueDate) < new Date();
    }).length;

    // Aplicação dos filtros
    const filteredTasks = tasks.filter((task) => {
        const matchesSearch = task.title
            .toLowerCase()
            .includes(searchTerm.toLowerCase().trim());

        const matchesStatus =
            statusFilter === "all" || task.status === statusFilter;

        const matchesPriority =
            priorityFilter === "all" || task.priority === priorityFilter;

        const isOverdue =
            task.dueDate &&
            task.status !== "completed" &&
            new Date(task.dueDate) < new Date();

        const matchesOverdue = !overdueOnly || isOverdue;

        return (
            matchesSearch &&
            matchesStatus &&
            matchesPriority &&
            matchesOverdue
        );
    });

    // Categorias cadastradas nas tarefas
    const categories = [...new Set(
        tasks
            .map((task) => task.category?.trim())
            .filter(Boolean)
    )].sort((a, b) => a.localeCompare(b));

    function handleLogout() {
        logoutUser();
        navigate("/");
    }

    // Aplicar filtro ao clicar em um indicador
    function handleSummaryFilter(filter) {
        setStatusFilter(filter.status);
        setOverdueOnly(filter.overdue);
        setSearchTerm("");
        setPriorityFilter("all");

        navigate("/tasks");
    }

    async function loadTasks() {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/tasks");
            setTasks(response.data.tasks);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Não foi possível carregar as tarefas."
            );
        } finally {
            setLoading(false);
        }
    }

    function clearForm() {
        setTitle("");
        setDescription("");
        setPriority("medium");
        setCategory("");
        setDueDate("");
        setEditingTaskId(null);
    }

    function handleEditTask(task) {
        setEditingTaskId(task._id);
        setTitle(task.title);
        setDescription(task.description || "");
        setPriority(task.priority);
        setCategory(task.category || "");

        if (task.dueDate) {
            const date = new Date(task.dueDate);
            date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
            setDueDate(date.toISOString().slice(0, 16));
        } else {
            setDueDate("");
        }

        navigate("/tasks");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    async function handleSaveTask(event) {
        event.preventDefault();

        try {
            setCreatingTask(true);
            setError("");

            const taskData = {
                title,
                description,
                priority,
                category,
                dueDate: dueDate || null
            };

            if (editingTaskId) {
                await api.put(`/tasks/${editingTaskId}`, taskData);
            } else {
                await api.post("/tasks", taskData);
            }

            clearForm();
            await loadTasks();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Não foi possível salvar a tarefa."
            );
        } finally {
            setCreatingTask(false);
        }
    }

    async function handleUpdateStatus(taskId, status) {
        try {
            setError("");

            await api.patch(`/tasks/${taskId}/status`, { status });
            await loadTasks();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Não foi possível atualizar o status."
            );
        }
    }

    async function handleDeleteTask(taskId) {
        const confirmed = window.confirm(
            "Tem certeza que deseja excluir esta tarefa?"
        );

        if (!confirmed) return;

        try {
            setError("");

            await api.delete(`/tasks/${taskId}`);

            if (editingTaskId === taskId) {
                clearForm();
            }

            await loadTasks();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Não foi possível excluir a tarefa."
            );
        }
    }

    async function handleCreateSubtask(event, taskId) {
        event.preventDefault();

        const subtaskTitle = subtaskTitles[taskId]?.trim();

        if (!subtaskTitle) return;

        try {
            setError("");

            await api.post(`/tasks/${taskId}/subtasks`, {
                title: subtaskTitle
            });

            setSubtaskTitles((previous) => ({
                ...previous,
                [taskId]: ""
            }));

            await loadTasks();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Não foi possível cadastrar a subtarefa."
            );
        }
    }

    async function handleUpdateSubtaskStatus(taskId, subtaskId, status) {
        try {
            setError("");

            await api.patch(
                `/tasks/${taskId}/subtasks/${subtaskId}/status`,
                { status }
            );

            await loadTasks();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Não foi possível atualizar a subtarefa."
            );
        }
    }

    async function handleEditSubtask(taskId, subtask) {
        const newTitle = window.prompt(
            "Digite o novo título da subtarefa:",
            subtask.title
        );

        if (newTitle === null || !newTitle.trim()) return;

        try {
            setError("");

            await api.put(
                `/tasks/${taskId}/subtasks/${subtask.id}`,
                { title: newTitle.trim() }
            );

            await loadTasks();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Não foi possível editar a subtarefa."
            );
        }
    }

    async function handleDeleteSubtask(taskId, subtaskId) {
        const confirmed = window.confirm(
            "Deseja realmente excluir esta subtarefa?"
        );

        if (!confirmed) return;

        try {
            setError("");

            await api.delete(
                `/tasks/${taskId}/subtasks/${subtaskId}`
            );

            await loadTasks();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Não foi possível excluir a subtarefa."
            );
        }
    }

    function getPriorityLabel(priority) {
        const labels = {
            low: "Baixa",
            medium: "Média",
            high: "Alta"
        };

        return labels[priority] || priority;
    }

    function getStatusLabel(status) {
        const labels = {
            pending: "Pendente",
            in_progress: "Em andamento",
            completed: "Concluída"
        };

        return labels[status] || status;
    }

    function clearFilters() {
        setSearchTerm("");
        setStatusFilter("all");
        setPriorityFilter("all");
        setOverdueOnly(false);
    }

    useEffect(() => {
        loadTasks();
    }, []);

    return (
        <div className="app-container">
            <aside className="sidebar">
                <h2 className="logo">NexTask</h2>

                <nav>
                    <NavLink
                        to="/dashboard"
                        style={({ isActive }) => ({
                            backgroundColor: isActive ? "#5546e8" : "transparent",
                            color: "#ffffff"
                        })}
                    >
                        Painel
                    </NavLink>

                    <NavLink
                        to="/tasks"
                        style={({ isActive }) => ({
                            backgroundColor: isActive ? "#5546e8" : "transparent",
                            color: "#ffffff"
                        })}
                    >
                        Minhas tarefas
                    </NavLink>

                    <NavLink
                        to="/categories"
                        style={({ isActive }) => ({
                            backgroundColor: isActive ? "#5546e8" : "transparent",
                            color: "#ffffff"
                        })}
                    >
                        Categorias
                    </NavLink>
                </nav>

                <div className="sidebar-footer">
                    <button
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        Sair
                    </button>
                </div>
            </aside>

            <main className="main-content">
                <header className="topbar">
                    <h1>{pageTitle}</h1>

                    <div className="user-info">
                        {user ? user.name : "Usuário"}
                    </div>
                </header>

                <section className="dashboard">

                    {currentPage === "/dashboard" && (
                        <>
                            <h2>Bem-vindo ao NexTask!</h2>

                            <p>
                                Organize suas tarefas e acompanhe seu progresso.
                            </p>

                            <DashboardSummary
                                totalTasks={totalTasks}
                                pendingTasks={pendingTasks}
                                inProgressTasks={inProgressTasks}
                                completedTasks={completedTasks}
                                overdueTasks={overdueTasks}
                                loading={loading}
                                onSelectFilter={handleSummaryFilter}
                            />
                        </>
                    )}

                    {currentPage === "/tasks" && (
                        <div className="tasks-section">
                            <h2>Gerenciamento de tarefas</h2>

                            {error && (
                                <p className="error-message">{error}</p>
                            )}

                            <TaskForm
                                title={title}
                                setTitle={setTitle}
                                description={description}
                                setDescription={setDescription}
                                priority={priority}
                                setPriority={setPriority}
                                category={category}
                                setCategory={setCategory}
                                dueDate={dueDate}
                                setDueDate={setDueDate}
                                editingTaskId={editingTaskId}
                                creatingTask={creatingTask}
                                handleSaveTask={handleSaveTask}
                                clearForm={clearForm}
                            />

                            <TaskFilters
                                searchTerm={searchTerm}
                                setSearchTerm={setSearchTerm}
                                statusFilter={statusFilter}
                                setStatusFilter={setStatusFilter}
                                priorityFilter={priorityFilter}
                                setPriorityFilter={setPriorityFilter}
                                overdueOnly={overdueOnly}
                                setOverdueOnly={setOverdueOnly}
                                filteredCount={filteredTasks.length}
                                totalCount={totalTasks}
                                clearFilters={clearFilters}
                            />

                            <TaskList
                                loading={loading}
                                tasks={tasks}
                                filteredTasks={filteredTasks}
                                handleEditTask={handleEditTask}
                                handleDeleteTask={handleDeleteTask}
                                handleUpdateStatus={handleUpdateStatus}
                                handleCreateSubtask={handleCreateSubtask}
                                handleUpdateSubtaskStatus={handleUpdateSubtaskStatus}
                                handleEditSubtask={handleEditSubtask}
                                handleDeleteSubtask={handleDeleteSubtask}
                                subtaskTitles={subtaskTitles}
                                setSubtaskTitles={setSubtaskTitles}
                                getPriorityLabel={getPriorityLabel}
                                getStatusLabel={getStatusLabel}
                            />
                        </div>
                    )}

                    {currentPage === "/categories" && (
                        <div className="tasks-section">
                            <h2>Minhas categorias</h2>

                            <p>
                                Confira as categorias utilizadas para organizar
                                suas tarefas.
                            </p>

                            {loading ? (
                                <p>Carregando categorias...</p>
                            ) : categories.length === 0 ? (
                                <p>
                                    Nenhuma categoria cadastrada ainda.
                                    Cadastre uma categoria ao criar uma tarefa.
                                </p>
                            ) : (
                                <div className="tasks-list">
                                    {categories.map((categoryName) => {
                                        const categoryTasks = tasks.filter(
                                            (task) => task.category?.trim() === categoryName
                                        );

                                        return (
                                            <div
                                                className="task-card"
                                                key={categoryName}
                                            >
                                                <h3>{categoryName}</h3>

                                                <p>
                                                    {categoryTasks.length}{" "}
                                                    {categoryTasks.length === 1
                                                        ? "tarefa"
                                                        : "tarefas"}
                                                </p>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    )}

                    {error && currentPage !== "/tasks" && (
                        <p className="error-message">{error}</p>
                    )}

                </section>
            </main>
        </div>
    );
}

export default Dashboard;
