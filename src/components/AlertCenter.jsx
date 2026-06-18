import { AlertTriangle } from "lucide-react";

export default function AlertCenter() {
  const alerts = [
    "Battery complaints increased by 32%",
    "Packaging complaints increased by 18%",
    "Refund requests trending upward"
  ];

  return (
    <div className="bg-white rounded-2xl border p-5 shadow-sm">
      <h2 className="font-bold text-xl mb-5">
        Critical Alerts
      </h2>

      <div className="space-y-3">
        {alerts.map((alert) => (
          <div
            key={alert}
            className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center gap-3"
          >
            <AlertTriangle className="text-amber-500" />
            {alert}
          </div>
        ))}
      </div>
    </div>
  );
}