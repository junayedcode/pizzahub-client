type ChartItem = {
  label: string;
  value: number;
};

type DashboardChartProps = {
  title: string;
  items: ChartItem[];
};

export default function DashboardChart({ title, items }: DashboardChartProps) {
  const highestValue = Math.max(...items.map((item) => item.value), 1);

  return (
    <section className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-extrabold text-[#292524]">{title}</h2>

      <div className="mt-6 space-y-4">
        {items.map((item) => {
          const width = Math.round((item.value / highestValue) * 100);

          return (
            <div key={item.label}>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-semibold text-gray-600">{item.label}</span>
                <span className="font-bold text-[#292524]">{item.value}</span>
              </div>

              <div className="h-3 w-full rounded-full bg-orange-50">
                <div
                  className="h-3 rounded-full bg-red-600"
                  style={{ width: `${width}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
