"use client";

import { useActionState } from "react";
import { submitFeedbackAction, ActionState } from "../actions/feedback";

const initialState: ActionState = {
  message: null,
  data: null,
  success: false,
};

export default function FeedbackForm() {
  const [state, formAction, isPending] = useActionState(submitFeedbackAction, initialState);

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white shadow-2xl rounded-[2rem] p-10 border border-gray-100">
        <h2 className="text-3xl font-extrabold text-gray-800 mb-8 text-center">
          Share Your <span className="text-indigo-600">Feedback</span>
        </h2>
        
        <form action={formAction} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-gray-500 ml-1">Full Name</label>
              <input
                name="name"
                placeholder="Enter your name"
                className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-gray-500 ml-1">Employee ID</label>
              <input
                name="empId"
                placeholder="EMP-1234"
                className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-gray-500 ml-1">Your Feedback</label>
            <textarea
              name="feedback"
              placeholder="How can we improve?"
              rows={4}
              className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all resize-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-5 rounded-2xl shadow-xl shadow-indigo-200 transition-all active:scale-[0.98] disabled:bg-gray-400"
          >
            {isPending ? "Submitting..." : "Submit Feedback"}
          </button>

          {state.message && (
            <div className={`p-4 rounded-xl text-center font-bold text-sm ${
              state.success ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
            }`}>
              {state.message}
            </div>
          )}
        </form>
      </div>

      {/* RECENT FEEDBACK ONLY */}
      {state.success && state.data && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-indigo-600 p-[1px] rounded-3xl overflow-hidden shadow-xl">
            <div className="bg-white p-8 rounded-[1.4rem]">
              <div className="flex justify-between items-center mb-4">
                <span className="bg-indigo-100 text-indigo-700 text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full">
                  Submitted Feedback
                </span>
                <span className="text-gray-400 text-xs font-mono">{state.data.empId}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{state.data.name}</h3>
              <p className="text-gray-600 leading-relaxed italic">"{state.data.feedback}"</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}