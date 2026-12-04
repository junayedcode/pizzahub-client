type StatusBadgeProps = {
  status: string;
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const value = (status || "pending").toLowerCase();

  let colorClass = "bg-yellow-100 text-yellow-700";

  if (value === "approved" || value === "accepted") {
    colorClass = "bg-green-100 text-green-700";
  } else if (value === "rejected" || value === "cancelled") {
    colorClass = "bg-red-100 text-red-700";
  } else if (value === "inactive") {
    colorClass = "bg-gray-100 text-gray-600";
  }

  const label = value.charAt(0).toUpperCase() + value.slice(1);

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-bold ${colorClass}`}>
      {label}
    </span>
  );
}
