import AdminModule from "../components/AdminModule";
import EmptyState from "../components/EmptyState";

export default function Enquiries() {
  return (
    <AdminModule
      title="Enquiries"
      description="Track potential customers and incoming leads."
    >
      <EmptyState
        title="No enquiries loaded"
        description="Customer enquiries will appear here."
      />
    </AdminModule>
  );
}