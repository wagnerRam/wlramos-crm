import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, Building2, CalendarDays,
  Check, ChevronDown, CircleDollarSign, Clock3, FileText, LayoutDashboard,
  MessageSquare, MoreHorizontal, Plus, Search, Sparkles, Target, Users,
  Wallet, Zap
} from "lucide-react";

const navItems = [
  { label: "Visão geral", icon: LayoutDashboard, active: true },
  { label: "Empresas", icon: Building2 },
  { label: "Prospecção", icon: Target },
  { label: "Propostas", icon: FileText },
  { label: "Conversas", icon: MessageSquare },
  { label: "Funil de vendas", icon: Activity },
  { label: "Documentos", icon: FileText },
];

const stats = [
  { label: "Empresas cadastradas", value: "128", change: "+12,8%", note: "vs. mês anterior", icon: Building2, positive: true },
  { label: "Oportunidades ativas", value: "34", change: "+8,2%", note: "vs. mês anterior", icon: Target, positive: true },
  { label: "Propostas enviadas", value: "19", change: "+4,5%", note: "vs. mês anterior", icon: FileText, positive: true },
  { label: "Receita em negociação", value: "R$ 48,5 mil", change: "Em andamento", note: "valor potencial", icon: Wallet, positive: false },
];

const companies = [
  { initials: "AC", name: "Alfa Componentes", segment: "Indústria", value: "R$ 12.500", status: "Em negociação", prospect: false },
  { initials: "NT", name: "NovaTech Soluções", segment: "Tecnologia", value: "R$ 8.900", status: "Novo contato", prospect: true },
  { initials: "GP", name: "Grupo Prime", segment: "Serviços", value: "R$ 6.400", status: "Em negociação", prospect: false },
  { initials: "MV", name: "Metalúrgica Vale", segment: "Indústria", value: "R$ 4.800", status: "Novo contato", prospect: true },
];

const activities = [
  { icon: FileText, title: "Proposta comercial preparada para Alfa Componentes", time: "Há 25 minutos" },
  { icon: Users, title: "Nova empresa adicionada à carteira", time: "Há 1 hora" },
  { icon: MessageSquare, title: "Conversa registrada com NovaTech Soluções", time: "Hoje, 10:42" },
  { icon: Check, title: "Oportunidade movida para negociação", time: "Hoje, 09:18" },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">W</div>
        <div><div className="brand-name">WLRamos CRM</div><div className="brand-sub">Business platform</div></div>
      </div>
      <div className="nav-label">Workspace</div>
      <nav className="nav-list" aria-label="Navegação principal">
        {navItems.map((item) => {
          const Icon = item.icon;
          return <a key={item.label} className={`nav-link ${item.active ? "active" : ""}`} href="#"><Icon /><span>{item.label}</span>{item.label === "Conversas" && <small className="nav-badge">3</small>}</a>;
        })}
      </nav>
      <div className="sidebar-bottom">
        <div className="ai-card">
          <div className="ai-card-top"><span className="ai-orb"><Sparkles size={14} /></span> WLRamos AI</div>
          <p>Seu assistente comercial inteligente. Analise oportunidades e prepare suas próximas ações.</p>
          <a href="#"><Sparkles size={13} /> Conhecer assistente</a>
        </div>
        <div className="profile">
          <div className="avatar">WR</div>
          <div><div className="profile-name">WLRamos Admin</div><div className="profile-role">Administrador</div></div>
          <MoreHorizontal size={17} color="#858591" style={{ marginLeft: "auto" }} />
        </div>
      </div>
    </aside>
  );
}

function RevenueChart() {
  return (
    <div className="chart-wrap">
      <svg className="chart" viewBox="0 0 620 205" role="img" aria-label="Gráfico ilustrativo de evolução comercial nos últimos seis meses">
        <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#9879ff" stopOpacity=".28" /><stop offset="100%" stopColor="#9879ff" stopOpacity="0" /></linearGradient></defs>
        {[25, 70, 115, 160].map((y) => <line key={y} x1="42" x2="608" y1={y} y2={y} className="chart-grid" />)}
        <path className="chart-area" d="M42 148 C80 138 88 125 132 132 S205 112 245 118 S315 78 358 91 S430 55 472 69 S550 28 608 34 L608 160 L42 160 Z" />
        <path className="chart-line" d="M42 148 C80 138 88 125 132 132 S205 112 245 118 S315 78 358 91 S430 55 472 69 S550 28 608 34" />
        {[["42","148"],["132","132"],["245","118"],["358","91"],["472","69"],["608","34"]].map(([cx,cy]) => <circle key={cx} className="chart-dot" cx={cx} cy={cy} r="4" />)}
        {["Jul","Ago","Set","Out","Nov","Dez"].map((m,i) => <text key={m} className="chart-label" x={42+i*113} y="190" textAnchor="middle">{m}</text>)}
      </svg>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main">
        <header className="topbar">
          <div className="mobile-brand"><span className="brand-mark">W</span> WLRamos CRM</div>
          <div className="breadcrumb">Workspace <span style={{ margin: "0 8px", color: "#555560" }}>/</span> <strong>Visão geral</strong></div>
          <div className="top-actions">
            <button className="icon-button" aria-label="Pesquisar"><Search size={16} /></button>
            <button className="icon-button" aria-label="Notificações"><Bell size={16} /></button>
            <div className="top-divider" />
            <div className="avatar">WR</div>
          </div>
        </header>

        <div className="page">
          <section className="welcome-row">
            <div>
              <div className="eyebrow">Painel de controle</div>
              <h1>Visão geral</h1>
              <p className="subtitle">Acompanhe o desempenho e as oportunidades do seu negócio.</p>
            </div>
            <button className="primary-button"><Plus size={15} /> Nova empresa</button>
          </section>

          <section className="stats-grid" aria-label="Indicadores comerciais">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return <article className="stat-card" key={stat.label}>
                <div className="stat-top"><span>{stat.label}</span><span className="stat-icon"><Icon size={16} /></span></div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-foot"><span className={stat.positive ? "positive" : "neutral"}>{stat.positive && <ArrowUpRight size={12} />}{stat.change}</span><span>{stat.note}</span></div>
              </article>;
            })}
          </section>

          <section className="content-grid">
            <article className="panel">
              <div className="panel-heading">
                <div><div className="panel-title">Desempenho comercial</div><div className="panel-caption">Evolução das oportunidades no período</div></div>
                <button className="period">Últimos 6 meses <ChevronDown size={12} style={{ display: "inline", marginLeft: 5 }} /></button>
              </div>
              <RevenueChart />
              <div className="legend"><span><i /> Oportunidades</span><span><i /> Período anterior</span></div>
            </article>
            <article className="panel">
              <div className="panel-heading"><div><div className="panel-title">Funil de vendas</div><div className="panel-caption">Oportunidades por etapa</div></div><button className="icon-button" aria-label="Mais opções"><MoreHorizontal size={16} /></button></div>
              <div className="pipeline-list">
                {[["Prospecção","34",100],["Contato realizado","26",76],["Proposta enviada","19",56],["Negociação","12",35],["Fechamento","7",21]].map(([label,count,width]) => <div className="pipeline-row" key={label}><span>{label}</span><div className="pipeline-track"><div className="pipeline-fill" style={{ width: `${width}%` }} /></div><span className="pipeline-count">{count}</span></div>)}
              </div>
            </article>
          </section>

          <section className="bottom-grid">
            <article className="panel">
              <div className="panel-heading"><div><div className="panel-title">Empresas recentes</div><div className="panel-caption">Últimas movimentações da sua carteira</div></div><a href="#" style={{ color: "#b9a8ff", fontSize: 10 }}>Ver todas <ArrowUpRight size={12} style={{ display: "inline" }} /></a></div>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Empresa</th><th>Segmento</th><th>Valor potencial</th><th>Status</th></tr></thead>
                  <tbody>{companies.map((company) => <tr key={company.name}>
                    <td><div className="company-cell"><span className="company-mark">{company.initials}</span>{company.name}</div></td>
                    <td>{company.segment}</td><td>{company.value}</td>
                    <td><span className={`status ${company.prospect ? "prospect" : ""}`}>{company.status}</span></td>
                  </tr>)}</tbody>
                </table>
              </div>
            </article>
            <article className="panel">
              <div className="panel-heading"><div><div className="panel-title">Atividades recentes</div><div className="panel-caption">O que está acontecendo no CRM</div></div><button className="icon-button" aria-label="Mais opções"><MoreHorizontal size={16} /></button></div>
              <div className="activity-list">
                {activities.map((activity) => { const Icon = activity.icon; return <div className="activity" key={activity.title}><span className="activity-icon"><Icon size={14} /></span><div><div className="activity-title">{activity.title}</div><div className="activity-time">{activity.time}</div></div></div>; })}
              </div>
            </article>
          </section>
          <div style={{ display: "flex", justifyContent: "center", marginTop: 22, color: "#666673", fontSize: 10 }}>WLRamos CRM · Sua operação comercial em um só lugar</div>
        </div>
      </main>
      <nav className="mobile-nav" aria-label="Navegação mobile">
        <a className="active" href="#"><LayoutDashboard /><span>Início</span></a>
        <a href="#"><Building2 /><span>Empresas</span></a>
        <a href="#"><Target /><span>Prospecção</span></a>
        <a href="#"><Sparkles /><span>WLRamos AI</span></a>
      </nav>
    </div>
  );
}
