import { FeedbackData } from "../actions/feedback";

export default function FeedbackList({ items }: { items: FeedbackData[] }) {
  if (items.length === 0) return null;

  return (
    <div className="mt-12 space-y-6">
      <div className="flex items-center gap-4">
        <div className="h-px flex-1 bg-gray-300"></div>
        <h3 className="text-gray-500 font-medium italic">Submitted Feedback</h3>
        <div className="h-px flex-1 bg-gray-300"></div>
      </div>
      
      <div className="grid gap-4">
        {items.map((item, index) => (
          <div 
            key={index} 
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div>
              <p className="text-xs font-bold text-indigo-500 uppercase tracking-wider">{item.empId}</p>
              <h4 className="text-lg font-bold text-gray-800">{item.name}</h4>
              <p className="text-gray-600 mt-1 italic">"{item.feedback}"</p>
            </div>
            <div className="text-right">
              <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full">
                Received
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}