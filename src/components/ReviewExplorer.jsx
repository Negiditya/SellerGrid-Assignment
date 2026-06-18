import { Search } from "lucide-react";
import { reviews } from "../data/mockData";

export default function ReviewExplorer() {
  return (
    <div className="bg-white rounded-2xl border p-6 shadow-sm">
      <h2 className="font-bold text-xl mb-5">
        Review Explorer
      </h2>

      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-3"
          />

          <input
            placeholder="Search reviews..."
            className="w-full border rounded-xl py-2 pl-10 pr-3"
          />
        </div>

        <select className="border rounded-xl px-4 py-2">
          <option>Product</option>
        </select>

        <select className="border rounded-xl px-4 py-2">
          <option>Rating</option>
        </select>

        <select className="border rounded-xl px-4 py-2">
          <option>Sentiment</option>
        </select>
      </div>

      <div className="space-y-4">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="border rounded-xl p-4"
          >
            <div className="flex justify-between">
              <div>
                <h4 className="font-semibold">
                  {review.product}
                </h4>

                <p className="text-sm text-slate-500">
                  {review.platform}
                </p>
              </div>

              <span>{review.rating}</span>
            </div>

            <p className="my-4 text-slate-700">
              {review.text}
            </p>

            <div className="flex gap-2">
              <span className="bg-slate-100 px-3 py-1 rounded-full text-sm">
                {review.sentiment}
              </span>

              <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm">
                {review.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}