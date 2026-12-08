
function TaskFilters({
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    overdueOnly,
    setOverdueOnly,
    filteredCount,
    totalCount,
    clearFilters
}) {
    return (
        <>
            <h2>Lista de tarefas</h2>

            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: "12px",
                margin: "20px 0"
            }}>
                <div className="form-group">
                    <label htmlFor="searchTask">Pesquisar tarefa</label>

                    <input
                        type="text"
                        id="searchTask"
                        placeholder="Digite o título..."
                        value={searchTerm}
                        onChange={(event) => setSearchTerm(event.target.value)}
                        style={{
                            padding: "11px",
                            border: "1px solid #cbd5e1",
                            borderRadius: "7px"
                        }}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="statusFilter">Filtrar por status</label>

                    <select
                        id="statusFilter"
                        value={statusFilter}
                        onChange={(event) => setStatusFilter(event.target.value)}
                        style={{
                            padding: "11px",
                            border: "1px solid #cbd5e1",
                            borderRadius: "7px"
                        }}
                    >
                        <option value="all">Todos os status</option>
                        <option value="pending">Pendente</option>
                        <option value="in_progress">Em andamento</option>
                        <option value="completed">Concluída</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="priorityFilter">Filtrar por prioridade</label>

                    <select
                        id="priorityFilter"
                        value={priorityFilter}
                        onChange={(event) => setPriorityFilter(event.target.value)}
                        style={{
                            padding: "11px",
                            border: "1px solid #cbd5e1",
                            borderRadius: "7px"
                        }}
                    >
                        <option value="all">Todas as prioridades</option>
                        <option value="low">Baixa</option>
                        <option value="medium">Média</option>
                        <option value="high">Alta</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="overdueFilter">Filtrar por prazo</label>

                    <select
                        id="overdueFilter"
                        value={overdueOnly ? "overdue" : "all"}
                        onChange={(event) =>
                            setOverdueOnly(event.target.value === "overdue")
                        }
                        style={{
                            padding: "11px",
                            border: "1px solid #cbd5e1",
                            borderRadius: "7px"
                        }}
                    >
                        <option value="all">Todas as tarefas</option>
                        <option value="overdue">Somente atrasadas</option>
                    </select>
                </div>
            </div>

            <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "10px",
                marginBottom: "20px"
            }}>
                <p>
                    Exibindo {filteredCount} de {totalCount} tarefas.
                </p>

                <button
                    type="button"
                    onClick={clearFilters}
                    style={{
                        padding: "9px 14px",
                        border: "none",
                        borderRadius: "6px",
                        backgroundColor: "#e2e8f0",
                        color: "#334155",
                        cursor: "pointer",
                        fontWeight: "600"
                    }}
                >
                    Limpar filtros
                </button>
            </div>
        </>
    );
}

export default TaskFilters;
