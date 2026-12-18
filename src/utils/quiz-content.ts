import { EMPTY_GUID } from "@/constants/utils";
import { IAnswer, IContent, IQuestion } from "@/types/backend";

export const createEmptyQuestion = (): IQuestion => ({
  id: EMPTY_GUID,
  text: "",
  type: "MultipleChoice",
  answers: [
    {
      id: EMPTY_GUID,
      text: "",
      isCorrect: true,
    },
    {
      id: EMPTY_GUID,
      text: "",
      isCorrect: false,
    },
  ],
});

export const createEmptyContent = (): IContent => ({
  id: EMPTY_GUID,
  instruction: "",
  passage: "",
  audioUrl: "",
  image: "",
  questions: [createEmptyQuestion()],
});

export const createEmptyAnswer = (): IAnswer => ({
  id: EMPTY_GUID,
  text: "",
  isCorrect: false,
});
