export default function TopIssues() {
  const issues = [
    "Packaging Damage",
    "Battery Problems",
    "Late Delivery",
    "Refund Requests"
  ];

  const praises = [
    "Product Quality",
    "Fast Shipping",
    "Value For Money",
    "Easy Installation"
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white rounded-2xl border p-5 shadow-sm">
        <h3 className="font-bold mb-4">
          Top Issues
        </h3>

        <div className="flex flex-wrap gap-2">
          {issues.map((issue) => (
            <span
              key={issue}
              className="bg-red-100 text-red-700 px-3 py-2 rounded-full"
            >
              {issue}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border p-5 shadow-sm">
        <h3 className="font-bold mb-4">
          Top Praises
        </h3>

        <div className="flex flex-wrap gap-2">
          {praises.map((item) => (
            <span
              key={item}
              className="bg-green-100 text-green-700 px-3 py-2 rounded-full"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}