import { colors } from "@/constants/tokens";
import { IQuiz } from "@/types/backend";

export const getDifficultyColor = (difficulty: IQuiz["difficulty"]) => {
  switch (difficulty) {
    case "Easy":
      return "#52c41a";

    case "Medium":
      return "#faad14";

    case "Hard":
      return "#ff4d4f";

    default:
      return "#999";
  }
};

export const getQuizIcon = (type: IQuiz["type"]) => {
  switch (type) {
    case "Reading":
      return "book-open";
    case "Listening":
      return "headphones";
    case "Writing":
      return "pen";
    case "Grammar":
      return "spell-check";
    case "Mixed":
      return "shuffle";
    default:
      return "book";
  }
};

export const getTypeColor = (type: IQuiz["type"]) => {
  switch (type) {
    case "Reading":
      return "#4096ff";
    case "Listening":
      return "#ffa940";
    case "Writing":
      return "#b37feb";
    case "Grammar":
      return "#73d13d";
    case "Mixed":
      return "#36cfc9";
    default:
      return colors.primary;
  }
};

export const getDuration = (startedAt: string, submittedAt: string) => {
  const start = new Date(startedAt).getTime();
  const end = new Date(submittedAt).getTime();

  const seconds = Math.max(0, Math.floor((end - start) / 1000));

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  if (minutes === 0) {
    return `${remainingSeconds}s`;
  }

  return `${minutes}m ${remainingSeconds}s`;
};

export const getSeconds = (seconds: number) => {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
};

export const getScoreColor = (score: number) => {
  if (score >= 90) return "#52c41a";
  if (score >= 80) return "#73d13d";
  if (score >= 70) return "#1890ff";
  if (score >= 60) return "#40a9ff";
  if (score >= 50) return "#faad14";
  if (score >= 40) return "#fa8c16";
  return "#ff4d4f";
};

export const getScoreLabel = (score: number) => {
  if (score >= 90) return "Excellent";
  if (score >= 80) return "Very good";
  if (score >= 70) return "Good";
  if (score >= 60) return "Above average";
  if (score >= 50) return "Average";
  if (score >= 40) return "Needs improvement";
  return "Keep practicing";
};

export const getGradeStyle = (grade?: string | null) => {
  switch (grade) {
    case "A":
      return { color: "#22c55e" };
    case "B":
      return { color: "#84cc16" };
    case "C":
      return { color: "#f59e0b" };
    case "D":
      return { color: "#f97316" };
    case "F":
      return { color: "#ef4444" };
    default:
      return { color: "#555" };
  }
};
