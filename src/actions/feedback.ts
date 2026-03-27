"use server";

export type FeedbackData = {
  name: string;
  empId: string;
  feedback: string;
};

export type ActionState = {
  message: string | null;
  data: FeedbackData | null; // Changed from array to single object
  success: boolean;
};

export async function submitFeedbackAction(prevState: ActionState, formData: FormData): Promise<ActionState> {
  await new Promise((res) => setTimeout(res, 800)); // Simulating delay

  const name = formData.get("name") as string;
  const empId = formData.get("empId") as string;
  const feedback = formData.get("feedback") as string;

  if (!name || !empId || !feedback) {
    return { ...prevState, message: "Fields cannot be empty", success: false };
  }

  // Only return the current submission data
  const recentEntry: FeedbackData = { name, empId, feedback };

  return {
    message: "Form is submitted successfully!",
    data: recentEntry,
    success: true,
  };
}