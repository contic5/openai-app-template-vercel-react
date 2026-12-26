import { z } from "zod";

export const QuestionResponse = z.object({
  answer: z.string().describe("A response to the question."),
  positivity: z.number().describe("How positive the question was").min(1).max(10)
});