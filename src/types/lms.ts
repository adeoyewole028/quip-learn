/** Shape returned by GET /lms/courses and GET /lms/course/{id} */
export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail_url?: string;
  cohort_restriction?: string;
  created_at?: string;
  // Present only on GET /lms/course/{id}
  modules?: Module[];
  totalLessons?: number;
  completedLessons?: number;
}

/** Every API response is wrapped in { res: "1" | "0" | 1 | 0; data: T } */
export interface ApiEnvelope<T> {
  res: number | string;
  data: T;
  message?: string;
  redirect?: string;
}

export interface User {
  id: string;
  first_name?: string;
  last_name?: string;
  name?: string;
  email: string;
  cohort?: string;
  status?: string;
  [key: string]: unknown;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface ChangePasswordPayload {
  email: string;
  old_password: string;
  new_password: string;
}

export interface CommunityQuestionPayload {
  author_id: number | string;
  title: string;
  summary: string;
  details: string;
  what_tried: string;
  tags: string[];
  audience: string;
}

export interface CommunityAnswerPayload {
  author_id: number | string;
  body: string;
}

export interface UpdateCommunityQuestionPayload {
  title: string;
  summary: string;
  details: string;
  what_tried?: string;
  tags: string[];
  audience: string;
}

export interface UpdateCommunityAnswerPayload {
  body: string;
}

export interface Module {
  id: string;
  course_id: string;
  title: string;
  order_index: string;
  live_date?: string | null;
  lessons: Lesson[];
}

/** 'text' is the API name for an article/reading lesson */
export type LessonType = 'text' | 'video' | 'quiz' | 'assignment';

export interface Lesson {
  id: string;
  module_id?: string;
  title: string;
  type: LessonType;
  duration?: string;  // e.g. "1m", "10m"
  order_index?: string;
  content?: LessonContent;
  completed?: boolean;
}

/** Discriminated union — shape depends on lesson type */
export type LessonContent =
  | TextLessonContent
  | VideoLessonContent
  | QuizLessonContent
  | AssignmentLessonContent;

export interface TextLessonContent {
  content_html: string;
  reading_time?: string;
}

export type VideoProvider = 'youtube' | 'vimeo' | 'loom' | string;

export interface VideoLessonContent {
  video_url: string;
  provider?: VideoProvider;
  description?: string;
}

export interface QuizLessonContent {
  /** Serialised JSON array of RawQuizQuestion objects */
  questions_json: string;
  passing_score?: string;
  max_attempts?: string | number;
  maxAttempts?: string | number;
  allowed_attempts?: string | number;
  allowedAttempts?: string | number;
  attempts?: string | number;
  attempt_limit?: string | number;
  attemptLimit?: string | number;
}

/** Shape of each item inside the parsed questions_json array */
export interface RawQuizQuestion {
  /** Question text */
  q: string;
  /** Answer options */
  a: string[];
  /** Index of correct answer */
  c: number;
}

export interface AssignmentLessonContent {
  instruction_html?: string;
  file_path?: string;
}

// Request / Response payloads

export interface SubmitQuizPayload {
  lessonId: string;
  user_id: string;
  score: number;
  answers: Record<number, number>; // questionIndex → selectedOptionIndex
}

export interface SubmitAssignmentPayload {
  lessonId: string;
  userId: string;
  text?: string;
  // file uploads handled as FormData externally
}

export interface CompleteLessonPayload {
  lessonId: string;
  user_id: string;
}

export interface UserCourseProgress {
  courseId: string;
  completedLessons?: number;
  totalLessons?: number;
  progressPercent?: number;
}

export interface UserProgress {
  courseProgress: Record<string, UserCourseProgress>;
  completedLessonIds: string[];
}

export interface CertificateOfCompletion {
  id: string;
  user_id: string;
  course_id: string;
  completed_at: string;
  course_title: string;
  first_name: string;
  last_name: string;
}

export interface JobOpportunity {
  id: string;
  title: string;
  company: string;
  location: string;
  country: string;
  job_type: string;
  description: string;
  application_link: string;
  created_at: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}
