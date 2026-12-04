type OrderTimelineProps = {
  status: string;
};

const steps = ["pending", "accepted"];

export default function OrderTimeline({ status }: OrderTimelineProps) {
  const value = (status || "pending").toLowerCase();

  if (value === "rejected" || value === "cancelled") {
    return (
      <div className="rounded-xl bg-red-50 p-4">
        <p className="font-bold text-red-700">
          This order was {value}.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {steps.map((step, index) => {
        const isDone =
          step === "pending" ||
          (step === "accepted" && value === "accepted");

        return (
          <div key={step} className="flex items-center gap-3">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
                isDone
                  ? "bg-green-600 text-white"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              {index + 1}
            </div>

            <span
              className={`text-sm font-semibold capitalize ${
                isDone ? "text-green-700" : "text-gray-500"
              }`}
            >
              {step}
            </span>

            {index < steps.length - 1 && (
              <span className="hidden text-gray-300 sm:inline">→</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
