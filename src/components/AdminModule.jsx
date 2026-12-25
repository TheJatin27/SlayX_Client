import { Plus } from "lucide-react";

export default function AdminModule({
  title,
  description,
  actionLabel,
  onAdd,
  children,
}) {
  return (
    <div>
      <div className="admin-header">
        <div>
          <span className="eyebrow">SLAYX CONTROL CENTER</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>

        {actionLabel && (
          <button
            type="button"
            className="btn btn-primary"
            onClick={onAdd}
          >
            <Plus size={19} />
            {actionLabel}
          </button>
        )}
      </div>

      <div className="admin-content">
        {children}
      </div>
    </div>
  );
}