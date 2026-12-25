import AdminModule from "../components/AdminModule";
import EmptyState from "../components/EmptyState";

export default function Services() {
  return (
    <AdminModule
      title="Services"
      description="Manage services displayed on your website."
      actionLabel="Add Service"
      onAdd={() => alert("Service editor coming next.")}
    >
      <EmptyState
        title="No services loaded"
        description="Dynamic service records will appear here."
      />
    </AdminModule>
  );
}