
function DashboardSummary({
    totalTasks,
    pendingTasks,
    inProgressTasks,
    completedTasks,
    overdueTasks,
    loading,
    onSelectFilter
}) {
    const cards = [
        {
            title: "Total de tarefas",
            value: totalTasks,
            filter: { status: "all", overdue: false },
            background: "#eef2ff",
            border: "#c7d2fe",
            titleColor: "#4338ca",
            valueColor: "#3730a3"
        },
        {
            title: "Pendentes",
            value: pendingTasks,
            filter: { status: "pending", overdue: false },
            background: "#fff7ed",
            border: "#fed7aa",
            titleColor: "#c2410c",
            valueColor: "#9a3412"
        },
        {
            title: "Em andamento",
            value: inProgressTasks,
            filter: { status: "in_progress", overdue: false },
            background: "#eff6ff",
            border: "#bfdbfe",
            titleColor: "#1d4ed8",
            valueColor: "#1e40af"
        },
        {
            title: "Concluídas",
            value: completedTasks,
            filter: { status: "completed", overdue: false },
            background: "#f0fdf4",
            border: "#bbf7d0",
            titleColor: "#15803d",
            valueColor: "#166534"
        },
        {
            title: "Atrasadas",
            value: overdueTasks,
            filter: { status: "all", overdue: true },
            background: "#fef2f2",
            border: "#fecaca",
            titleColor: "#b91c1c",
            valueColor: "#991b1b"
        }
    ];

    return (
        <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "15px",
            marginTop: "25px",
            marginBottom: "35px"
        }}>
            {cards.map((card) => (
                <button
                    type="button"
                    key={card.title}
                    onClick={() => onSelectFilter(card.filter)}
                    disabled={loading}
                    style={{
                        padding: "20px",
                        borderRadius: "12px",
                        backgroundColor: card.background,
                        border: `1px solid ${card.border}`,
                        textAlign: "left",
                        cursor: loading ? "not-allowed" : "pointer",
                        opacity: loading ? 0.7 : 1,
                        transition: "transform 0.2s, box-shadow 0.2s"
                    }}
                    onMouseEnter={(event) => {
                        if (!loading) {
                            event.currentTarget.style.transform = "translateY(-3px)";
                            event.currentTarget.style.boxShadow = "0 5px 12px rgba(0,0,0,0.08)";
                        }
                    }}
                    onMouseLeave={(event) => {
                        event.currentTarget.style.transform = "translateY(0)";
                        event.currentTarget.style.boxShadow = "none";
                    }}
                >
                    <p style={{
                        color: card.titleColor,
                        fontSize: "14px",
                        fontWeight: "bold"
                    }}>
                        {card.title}
                    </p>

                    <h2 style={{
                        color: card.valueColor,
                        fontSize: "30px",
                        margin: "8px 0 0"
                    }}>
                        {loading ? "..." : card.value}
                    </h2>

                    <span style={{
                        display: "block",
                        marginTop: "8px",
                        fontSize: "12px",
                        color: card.titleColor
                    }}>
                        Clique para visualizar
                    </span>
                </button>
            ))}
        </div>
    );
}

export default DashboardSummary;
