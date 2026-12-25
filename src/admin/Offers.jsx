import AdminModule from "../components/AdminModule";
import EmptyState from "../components/EmptyState";

export default function Offers() {
  return (
    <AdminModule
      title="Offers & Promotions"
      description="Manage discounts, campaigns and promotional codes."
      actionLabel="Create Offer"
      onAdd={() => alert("Offer editor coming next.")}
    >
      <EmptyState
        title="No offers loaded"
        description="Your promotional campaigns will appear here."
      />
    </AdminModule>
  );
}