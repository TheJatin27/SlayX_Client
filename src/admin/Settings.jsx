import AdminModule from "../components/AdminModule";
import EmptyState from "../components/EmptyState";

export default function Settings() {
  return (
    <AdminModule
      title="Website Settings"
      description="Manage your website and business information."
    >
      <EmptyState
        title="Settings not connected"
        description="Website settings will be available after database integration."
      />
    </AdminModule>
  );
}