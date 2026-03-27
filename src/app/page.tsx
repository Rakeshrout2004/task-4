import FeedbackForm from "../components/FeedbackForm";

export default function Page() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="container mx-auto">
        {/* Header removed as requested */}
        <FeedbackForm />
      </div>
    </main>
  );
}