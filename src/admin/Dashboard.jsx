import {
  FolderKanban,
  Users,
  Mail,
  MessageSquareQuote,
} from "lucide-react";

const stats = [
  {
    title: "Total Projects",
    value: "—",
    icon: FolderKanban,
  },
  {
    title: "Total Clients",
    value: "—",
    icon: Users,
  },
  {
    title: "Testimonials",
    value: "—",
    icon: MessageSquareQuote,
  },
  {
    title: "New Enquiries",
    value: "—",
    icon: Mail,
  },
];

export default function Dashboard() {
  return (
    <div>
      <div className="admin-header">
        <div>
          <span className="eyebrow">CONTROL CENTER</span>
          <h1>Welcome back.</h1>
          <p>Manage everything happening at SLAYX.</p>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map(({ title, value, icon: Icon }) => (
          <article className="card stat-card" key={title}>
            <div className="icon-box">
              <Icon size={22} />
            </div>

            <p>{title}</p>
            <h2>{value}</h2>
          </article>
        ))}
      </div>

      <div className="card admin-content">
        <h3>Recent Activity</h3>
        <p>
          Your recent enquiries and updates will appear here.
        </p>
      </div>
    </div>
  );
}