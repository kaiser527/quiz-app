export interface IBackendRes<T> {
  statusCode: number;
  message: string;
  result: T;
}

export interface IMeta {
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  totalCount?: number;
}

export interface IModelPaginate<T> {
  meta: IMeta;
  data: T[];
}

export interface IAccount extends IUser {
  accessToken: string;
  refreshToken: string;
}

export interface IUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
  image: string;
  role: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IRNFile {
  uri: string;
  name: string;
  type: string;
}

export interface IQuiz {
  id: string;
  title: string;
  type: "Reading" | "Writing" | "Listening" | "Mixed" | "Grammar";
  difficulty: "Easy" | "Medium" | "Hard";
  image: string;
  timeSeconds: number;
  questionCount?: number;
  createdAt?: string;
  updatedAt?: string;
  contents?: IContent[];
}

export interface IContent {
  id: string;
  instruction: string;
  passage?: string;
  audioUrl?: string;
  image?: string;
  questions: IQuestion[];
}

export interface IQuestion {
  id: string;
  text: string;
  type: "Essay" | "TrueFalse" | "MultipleChoice";
  answers: IAnswer[];
}

export interface IAnswer {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface IHistory {
  id: string;
  score?: number;
  quizId: string;
  quizTitle: string;
  isComplete: boolean;
  expiresAt: string;
  startedAt: string;
  submittedAt: string;
  essayCount?: number;
  userAnswers?: IUserAnswer[];
  user?: {
    id: string;
    image: string;
    email: string;
  };
}

export interface IUserAnswer {
  id: string;
  quizHistoryId: string;
  questionId: string;
  selectedAnswerId?: string | null;
  questionText?: string;
  essayAnswer?: string | null;
  isCorrect?: boolean | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface IStreak {
  currentStreak: number;
  week: { date: string; completed: boolean }[];
}

export interface IOverall {
  readingScore: string;
  grammarScore: string;
  writingScore: string;
  listeningScore: string;
  overallScore: string;
}

export interface IPoint extends Pick<IHistory, "score" | "submittedAt"> {
  attemp: number;
  quizId: string;
  type: "Reading" | "Writing" | "Listening" | "Mixed" | "Grammar";
}

export interface IGradeDistribution {
  grade: string;
  count: number;
  percentage: number;
}

export interface IProgress {
  points: IPoint[];
  streak: IStreak;
  overall: IOverall;
  gradeDistribution: IGradeDistribution[];
}
