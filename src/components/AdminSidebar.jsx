import { NavLink, Link } from "react-router-dom";

import {
  LayoutDashboard,
  FolderKanban,
  Users,
  MessageSquareQuote,
  Briefcase,
  Tag,
  Mail,
  Settings,
  ArrowLeft,
} from "lucide-react";

const menu = [
  {
    name: "Dashboard",
    path: "/admin",
    icon: LayoutDashboard,
  },
  {
    name: "Projects",
    path: "/admin/projects",
    icon: FolderKanban,
  },
  {
    name: "Clients",
    path: "/admin/clients",
    icon: Users,
  },
  {
    name: "Testimonials",
    path: "/admin/testimonials",
    icon: MessageSquareQuote,
  },
  {
    name: "Services",
    path: "/admin/services",
    icon: Briefcase,
  },
  {
    name: "Offers",
    path: "/admin/offers",
    icon: Tag,
  },
  {
    name: "Enquiries",
    path: "/admin/enquiries",
    icon: Mail,
  },
  {
    name: "Settings",
    path: "/admin/settings",
    icon: Settings,
  },
];

export default function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <Link to="/admin" className="logo">
        SLAY<span>X.</span>
      </Link>

      <p className="admin-label">ADMIN PANEL</p>

      <nav>
        {menu.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/admin"}
            className={({ isActive }) =>
              isActive
                ? "admin-link active"
                : "admin-link"
            }
          >
            <Icon size={19} />
            {name}
          </NavLink>
        ))}
      </nav>

      <Link to="/" className="admin-link back-link">
        <ArrowLeft size={19} />
        Back to Website
      </Link>
    </aside>
  );
}