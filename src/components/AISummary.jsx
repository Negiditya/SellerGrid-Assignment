export default function AISummary() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <h2 className="text-xl font-bold mb-6">AI Review Summary</h2>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold text-green-600 mb-3">
            Customers Love
          </h3>

          <ul className="space-y-3">
            <li>✅ Product Quality</li>
            <li>✅ Fast Delivery</li>
            <li>✅ Easy Setup</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-red-600 mb-3">
            Customers Dislike
          </h3>

          <ul className="space-y-3">
            <li>❌ Packaging Damage</li>
            <li>❌ Battery Issues</li>
            <li>❌ Delayed Shipping</li>
          </ul>
        </div>
      </div>
    </div>
  );
}