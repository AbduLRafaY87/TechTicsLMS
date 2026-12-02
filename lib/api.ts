import { getSupabaseClient } from './supabase';

// ── Response Types ────────────────────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  data: T;
  status: number;
}

// ── Auth ──────────────────────────────────────────────────────────────────────

export type UserRole = 'STUDENT' | 'TEACHER' | 'ADMIN';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string | null;
  bio?: string | null;
  phone?: string | null;
  createdAt: string;
  updatedAt: string;
  notifEmail?: boolean;
  notifPush?: boolean;
  notifAssignment?: boolean;
  notifGrade?: boolean;
  notifNewCourse?: boolean;
  privacyProfile?: boolean;
  privacyActivity?: boolean;
  emailVerified?: boolean;
}

export interface AuthTokenResponse {
  token: string;
  user: User;
}

// ── Courses ───────────────────────────────────────────────────────────────────

export interface Course {
  id: string;
  title: string;
  description?: string;
  thumbnail?: string;
  trailerUrl?: string;
  teacherId: string;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export type CreateCourseData = Pick<Course, 'title' | 'description'> & {
  thumbnail?: string;
  trailerUrl?: string;
};
export type UpdateCourseData = Partial<CreateCourseData & { isPublished: boolean }>;

// ── Enrollment Requests ───────────────────────────────────────────────────────

export type EnrollmentRequestStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface EnrollmentRequest {
  id: string;
  userId: string;
  courseId: string;
  status: EnrollmentRequestStatus;
  adminNote?: string | null;
  requestedAt?: string;
  reviewedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
  user?: Pick<User, 'id' | 'name' | 'email' | 'avatar'>;
  course?: Pick<Course, 'id' | 'title' | 'thumbnail'> & {
    teacher?: Pick<User, 'id' | 'name'>;
  };
}

export interface EnrollmentRequestStats {
  pending: number;
  approved: number;
  rejected: number;
  total: number;
}

// ── Modules ───────────────────────────────────────────────────────────────────

export interface Module {
  id: string;
  courseId: string;
  title: string;
  description?: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export type CreateModuleData = Pick<Module, 'courseId' | 'title' | 'order'> & Pick<Module, 'description'>;
export type UpdateModuleData = Partial<Pick<Module, 'title' | 'description' | 'order'>>;

export interface ReorderModulesData {
  moduleIds: string[];
}

// ── Lessons ───────────────────────────────────────────────────────────────────

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  content?: string;
  videoUrl?: string;
  duration?: number;
  order: number;
  isFree?: boolean;
  createdAt: string;
  updatedAt: string;
}

export type CreateLessonData = Pick<Lesson, 'moduleId' | 'title' | 'content' | 'videoUrl' | 'duration' | 'order' | 'isFree'>;
export type UpdateLessonData = Partial<Pick<Lesson, 'title' | 'content' | 'videoUrl' | 'duration' | 'order' | 'isFree'>>;

export interface ReorderLessonsData {
  lessonIds: string[];
}

// ── Assignments ───────────────────────────────────────────────────────────────

export type AttachmentType = 'link' | 'pdf';

export interface Attachment {
  id: string;
  type: AttachmentType;
  name: string;
  url: string;
  size?: number;
}

export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  description?: string;
  dueDate?: string;
  maxPoints?: number;
  attachments?: Attachment[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateAssignmentData {
  courseId: string;
  title: string;
  description?: string;
  dueDate?: string;
  maxPoints?: number;
  attachments?: Attachment[];
  moduleId?: string;
}

export type UpdateAssignmentData = Partial<CreateAssignmentData>;

// ── Submissions ───────────────────────────────────────────────────────────────

export interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  content?: string;
  fileUrl?: string;
  grade?: number;
  feedback?: string;
  submittedAt: string;
}

export type CreateSubmissionData = Pick<Submission, 'assignmentId' | 'content' | 'fileUrl'>;

export interface GradeSubmissionData {
  grade: number;
  feedback?: string;
}

export interface BulkGradeSubmissionsData {
  grades: Array<{ submissionId: string } & GradeSubmissionData>;
}

// ── Quizzes ───────────────────────────────────────────────────────────────────

export type QuizStatus = 'DRAFT' | 'PUBLISHED';

export interface Quiz {
  id: string;
  courseId: string;
  title: string;
  description?: string | null;
  status: QuizStatus;
  isPublished: boolean;
  duration?: number | null;
  maxAttempts: number;
  passingScore: number;
  dueDate?: string | null;
  createdAt: string;
  updatedAt: string;
}

export type CreateQuizData = Pick<Quiz, 'courseId' | 'title'> & {
  description?: string;
  duration?: number;
  maxAttempts?: number;
  passingScore?: number;
  dueDate?: string;
  moduleId?: string;
};

export type UpdateQuizData = Partial<{
  courseId: string;
  title: string;
  description?: string;
  duration?: number;
  maxAttempts?: number;
  passingScore?: number;
  dueDate?: string;
  isPublished?: boolean;
}>;

// ── Quiz Questions ────────────────────────────────────────────────────────────

export interface QuizQuestionOption {
  text: string;
  imageUrl?: string | null;
}

export interface QuizQuestion {
  id: string;
  quizId: string;
  text: string;
  imageUrl?: string | null;
  options: QuizQuestionOption[];
  correctOption: number;
  explanation?: string | null;
  points?: number;
  order?: number;
}

export interface CreateQuestionData {
  text: string;
  imageUrl?: string | null;
  options: QuizQuestionOption[];
  correctOption: number;
  explanation?: string | null;
  points?: number;
}

export type UpdateQuestionData = Partial<CreateQuestionData>;

export interface BulkAddQuestionsData {
  questions: CreateQuestionData[];
}

export interface QuizAttemptAnswers {
  [questionId: string]: number;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  studentId: string;
  answers: QuizAttemptAnswers;
  score?: number;
  submittedAt: string;
}

// ── Attendance ────────────────────────────────────────────────────────────────

export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export interface Attendance {
  id: string;
  courseId: string;
  userId: string;
  date: string;
  status: AttendanceStatus;
}

export type MarkAttendanceData = Pick<Attendance, 'courseId' | 'userId' | 'date' | 'status'>;
export type UpdateAttendanceData = Partial<Pick<Attendance, 'status'>>;

export interface BulkAttendanceData {
  courseId: string;
  date: string;
  records: Array<Pick<Attendance, 'userId' | 'status'>>;
}

// ── Grades ────────────────────────────────────────────────────────────────────

export interface Grade {
  id: string;
  courseId: string;
  studentId: string;
  assignmentId?: string;
  value: number;
  notes?: string;
  createdAt: string;
}

export type CreateGradeData = Pick<Grade, 'courseId' | 'studentId' | 'assignmentId' | 'value' | 'notes'>;
export type UpdateGradeData = Partial<Pick<Grade, 'value' | 'notes'>>;

// ── Notifications ─────────────────────────────────────────────────────────────

export interface Notification {
  id: string;
  userId: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

// ── Messages ──────────────────────────────────────────────────────────────────

export interface Message {
  id: string;
  senderId: string;
  recipientId: string;
  content: string;
  createdAt: string;
}

export type SendMessageData = Pick<Message, 'recipientId' | 'content'>;

// ── Discussions ───────────────────────────────────────────────────────────────

export interface Discussion {
  id: string;
  courseId: string;
  authorId: string;
  title: string;
  content: string;
  replies: DiscussionReply[];
  createdAt: string;
}

export interface DiscussionReply {
  id: string;
  discussionId: string;
  authorId: string;
  content: string;
  createdAt: string;
}

export type CreateDiscussionData = Pick<Discussion, 'courseId' | 'title' | 'content'>;

// ── Announcements ─────────────────────────────────────────────────────────────

export interface Announcement {
  id: string;
  courseId: string;
  authorId: string;
  title: string;
  content: string;
  createdAt: string;
}

export type CreateAnnouncementData = Pick<Announcement, 'courseId' | 'title' | 'content'>;
export type UpdateAnnouncementData = Partial<Pick<Announcement, 'title' | 'content'>>;

// ── Settings ──────────────────────────────────────────────────────────────────

export interface UpdateProfileData {
  name?: string;
  bio?: string;
  phone?: string;
}

export interface UpdateNotificationsData {
  notifEmail?: boolean;
  notifPush?: boolean;
  notifAssignment?: boolean;
  notifGrade?: boolean;
  notifNewCourse?: boolean;
}

export interface UpdatePrivacyData {
  privacyProfile?: boolean;
  privacyActivity?: boolean;
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
}

// ── Core request helper ───────────────────────────────────────────────────────

// Supabase records are dynamically keyed until the parent schema exports generated database types.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;
type Mapper<T = Row> = (row: Row) => T;
const response = <T>(data: T, status = 200): ApiResponse<T> => ({ data, status });
function throwError(error: { message?: string; code?: string } | null, operation: string): void {
  if (!error) return;
  if (error.code === 'PGRST202') {
    throw new Error(`${operation}: the required Supabase function is missing from the schema cache. Apply the latest Supabase migration, then reload the schema cache.`);
  }
  throw new Error(`${operation}: ${error.message || 'Supabase request failed'}`);
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function camelize(value: any): any {
  if (Array.isArray(value)) return value.map(camelize);
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key.replace(/_([a-z])/g, (_, c: string) => c.toUpperCase()), camelize(item)]));
}
function mapUser(row: Row, authUser?: Row): User {
  return { id: row.id, name: row.name ?? authUser?.user_metadata?.name ?? '', email: row.email ?? authUser?.email ?? '',
    role: row.role ?? 'STUDENT', avatar: row.avatar ?? null, bio: row.bio ?? null, phone: row.phone ?? null,
    createdAt: row.created_at ?? '', updatedAt: row.updated_at ?? '', notifEmail: row.notif_email,
    notifPush: row.notif_push, notifAssignment: row.notif_assignment,
    notifGrade: row.notif_grade, notifNewCourse: row.notif_new_course,
    privacyProfile: row.privacy_profile, privacyActivity: row.privacy_activity,
    emailVerified: Boolean(authUser?.email_confirmed_at) };
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapRow(table: string, input: Row): any {
  const row = camelize(input);
  if (table === 'profiles') return mapUser(input);
  if (table === 'assignments') row.maxPoints = input.max_points;
  if (table === 'submissions') row.studentId = input.student_id;
  if (table === 'questions') row.correctOption = Number(input.correct_option);
  if (table === 'student_quiz_questions') {
    delete row.correctOption;
    delete row.correct_option;
  }
  if (table === 'quizzes') row.isPublished = input.is_published === true && input.status === 'PUBLISHED';
  if (table === 'attendance' && row.status) row.status = String(row.status).toLowerCase();
  if (table === 'grades') {
    row.studentId = input.user_id;
    row.value = input.score;
    row.assignmentId = input.assignment_id ?? null;
    row.notes = input.notes ?? null;
  }
  if (table === 'discussions' || table === 'discussion_replies') row.authorId = input.user_id;
  if (table === 'messages') row.recipientId = input.receiver_id;
  return row;
}
function dbFields(value: Row, aliases: Record<string, string> = {}): Row {
  return Object.fromEntries(Object.entries(value).filter(([, v]) => v !== undefined).map(([key, v]) => [aliases[key] || key.replace(/[A-Z]/g, c => `_${c.toLowerCase()}`), v]));
}
async function currentUser() {
  const client = getSupabaseClient();
  const { data, error } = await client.auth.getUser();
  throwError(error, 'Getting the signed-in user');
  if (!data.user) throw new Error('You must be signed in to perform this operation.');
  return { client, user: data.user };
}
async function profileFor(user: Row): Promise<User> {
  const { data, error } = await getSupabaseClient().from('profiles').select('*').eq('id', user.id).maybeSingle();
  throwError(error, 'Loading the user profile');
  if (!data) throw new Error('No profile is available for the signed-in user.');
  return mapUser(data, user);
}
function queryParams(query: string): URLSearchParams { return new URLSearchParams(query.startsWith('?') ? query.slice(1) : query); }
async function listRows<T = Row>(table: string, query: string, allowed: string[], mapper: Mapper<T> = row => mapRow(table, row)): Promise<T[]> {
  const client = getSupabaseClient();
  let request = client.from(table).select('*');
  const params = queryParams(query), aliases: Record<string, string> = { studentId: 'student_id', recipientId: 'receiver_id' };
  params.forEach((value, key) => {
    if (['limit', 'page', 'search', 'sort'].includes(key)) return;
    const col = aliases[key] || key.replace(/[A-Z]/g, c => `_${c.toLowerCase()}`);
    if (allowed.includes(col)) request = request.eq(col, value);
  });
  const limit = Number(params.get('limit')), page = Number(params.get('page'));
  if (Number.isFinite(limit) && limit > 0) {
    const size = Math.min(limit, 500);
    request = Number.isFinite(page) && page > 1 ? request.range((page - 1) * size, page * size - 1) : request.limit(size);
  }
  const { data, error } = await request;
  throwError(error, `Loading ${table}`);
  return (data || []).map(mapper);
}
async function getRow<T = Row>(table: string, id: string, mapper: Mapper<T> = row => mapRow(table, row)): Promise<T> {
  const { data, error } = await getSupabaseClient().from(table).select('*').eq('id', id).maybeSingle();
  throwError(error, `Loading ${table} record`);
  if (!data) throw new Error(`${table} record was not found or is not accessible.`);
  return mapper(data);
}
async function insertRow<T = Row>(table: string, values: Row, mapper: Mapper<T> = row => mapRow(table, row), aliases: Record<string, string> = {}): Promise<T> {
  const { data, error } = await getSupabaseClient().from(table).insert(dbFields(values, aliases)).select('*').single();
  throwError(error, `Creating ${table} record`);
  return mapper(data);
}
async function updateRow<T = Row>(table: string, id: string, values: Row, mapper: Mapper<T> = row => mapRow(table, row), aliases: Record<string, string> = {}): Promise<T> {
  const { data, error } = await getSupabaseClient().from(table).update(dbFields(values, aliases)).eq('id', id).select('*').maybeSingle();
  throwError(error, `Updating ${table} record`);
  if (!data) throw new Error(`${table} record was not found or update is not permitted by RLS.`);
  return mapper(data);
}
async function deleteRow(table: string, id: string): Promise<void> {
  const { data, error } = await getSupabaseClient().from(table).delete().eq('id', id).select('id').maybeSingle();
  throwError(error, `Deleting ${table} record`);
  if (!data) throw new Error(`${table} record was not found or deletion is not permitted by RLS.`);
}
function mapQuestion(row: Row): QuizQuestion { return { ...mapRow('questions', row), options: Array.isArray(row.options) ? row.options : [] }; }
function mapCourseQuiz(row: Row, includeQuestionDetails: boolean): Row {
  const quiz = mapRow('quizzes', row) as Row;
  if (includeQuestionDetails) {
    quiz.questions = (row.questions || []).map(mapQuestion);
  } else {
    quiz.totalQuestions = (row.questions || []).length;
    delete quiz.questions;
  }
  return quiz;
}
function questionFields(data: CreateQuestionData | UpdateQuestionData): Row {
  const fields: Row = { ...data };
  if (fields.correctOption !== undefined) fields.correctOption = String(fields.correctOption);
  return dbFields(fields);
}
function getFile(formData: FormData): File {
  const file = Array.from(formData.values()).find(value => value instanceof File);
  if (!(file instanceof File)) throw new Error('The upload form does not contain a file.');
  return file;
}
function getVideoDuration(file: File): Promise<number> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file), video = document.createElement('video');
    video.preload = 'metadata';
    video.onloadedmetadata = () => { URL.revokeObjectURL(url); resolve(video.duration); };
    video.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Could not read video duration.')); };
    video.src = url;
  });
}
async function upload(file: File, bucket: 'lms-media' | 'lms-private', folder: string, privateFile = false): Promise<{ path: string; url: string }> {
  const { client, user } = await currentUser(), name = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const path = `${user.id}/${folder}/${crypto.randomUUID()}-${name}`;
  const { error } = await client.storage.from(bucket).upload(path, file, { upsert: false, contentType: file.type || undefined });
  throwError(error, 'Uploading file');
  if (privateFile) {
    const { data, error: signedError } = await client.storage.from(bucket).createSignedUrl(path, 3600);
    throwError(signedError, 'Creating a private file URL');
    if (!data?.signedUrl) throw new Error('Supabase did not return a signed URL for the private file.');
    return { path, url: data.signedUrl };
  }
  const { data } = client.storage.from(bucket).getPublicUrl(path);
  if (!data.publicUrl) throw new Error('Supabase did not return a public URL for the uploaded file.');
  return { path, url: data.publicUrl };
}
async function updatePreferences(values: Row): Promise<User> {
  const { client, user } = await currentUser();
  const { data, error } = await client.from('profiles').update(dbFields(values)).eq('id', user.id).select('*').single();
  throwError(error, 'Updating profile preferences');
  return mapUser(data, user);
}
async function changeSubmissionGrade(id: string, data: GradeSubmissionData): Promise<Submission> {
  return updateRow('submissions', id, { grade: data.grade, feedback: data.feedback, status: 'GRADED', gradedAt: new Date().toISOString() }, row => mapRow('submissions', row));
}
async function loadQuizAttempts(quizId: string): Promise<Row[]> {
  const client = getSupabaseClient();
  const { data, error } = await client.from('quiz_attempts')
    .select('*, answers(*)')
    .eq('quiz_id', quizId)
    .order('started_at', { ascending: false });
  throwError(error, 'Loading quiz attempts');
  const attempts = data || [];
  const userIds = Array.from(new Set(attempts.map((attempt: Row) => attempt.user_id)));
  const { data: profiles, error: profileError } = userIds.length
    ? await client.from('public_profiles').select('id,name,avatar,role').in('id', userIds)
    : { data: [], error: null };
  throwError(profileError, 'Loading quiz attempt student profiles');
  const profileById = new Map((profiles || []).map((profile: Row) => [profile.id, profile]));
  return attempts.map((attempt: Row) => {
    const profile = profileById.get(attempt.user_id) as Row | undefined;
    return {
      id: attempt.id,
      quizId: attempt.quiz_id,
      userId: attempt.user_id,
      score: attempt.score,
      passed: attempt.passed,
      startedAt: attempt.started_at,
      completedAt: attempt.completed_at,
      user: {
        id: attempt.user_id,
        name: profile?.name || '',
        email: '',
        avatar: profile?.avatar ?? null,
      },
      answers: (attempt.answers || []).map((answer: Row) => ({
        id: answer.id,
        questionId: answer.question_id,
        selectedOption: Number(answer.selected_option),
        isCorrect: answer.is_correct,
      })),
    };
  });
}
async function studentQuizzes(query: string): Promise<Row[]> {
  const { client, user } = await currentUser();
  const quizzes = await listRows('quizzes', query, ['id', 'course_id', 'status']);
  if (!quizzes.length) return [];
  const quizIds = quizzes.map((quiz: Row) => quiz.id);
  const courseIds = Array.from(new Set(quizzes.map((quiz: Row) => quiz.courseId)));
  const [coursesResult, questionsResult, attemptsResult] = await Promise.all([
    client.from('courses').select('id,title').in('id', courseIds),
    client.from('student_quiz_questions').select('quiz_id,points').in('quiz_id', quizIds),
    client.from('quiz_attempts').select('quiz_id,score,completed_at').eq('user_id', user.id).in('quiz_id', quizIds).order('started_at', { ascending: false }),
  ]);
  throwError(coursesResult.error, 'Loading quiz course titles');
  throwError(questionsResult.error, 'Counting quiz questions');
  throwError(attemptsResult.error, 'Loading student quiz attempts');
  const courses = new Map((coursesResult.data || []).map((course: Row) => [course.id, course]));
  const questionStats = new Map<string, { count: number; points: number }>();
  (questionsResult.data || []).forEach((question: Row) => {
    const stat = questionStats.get(question.quiz_id) || { count: 0, points: 0 };
    stat.count++;
    stat.points += Number(question.points) || 0;
    questionStats.set(question.quiz_id, stat);
  });
  const attemptStats = new Map<string, { count: number; score?: number; completedAt?: string }>();
  (attemptsResult.data || []).forEach((attempt: Row) => {
    const stat = attemptStats.get(attempt.quiz_id) || { count: 0, score: attempt.score ?? undefined, completedAt: attempt.completed_at ?? undefined };
    stat.count++;
    attemptStats.set(attempt.quiz_id, stat);
  });
  return quizzes.map((quiz: Row) => {
    const questions = questionStats.get(quiz.id) || { count: 0, points: 0 };
    const attempts = attemptStats.get(quiz.id) || { count: 0 };
    return {
      ...quiz,
      course: courses.get(quiz.courseId) || { id: quiz.courseId, title: 'Unknown Course' },
      totalQuestions: questions.count,
      totalMarks: questions.points,
      attempts: attempts.count,
      lastScore: attempts.score,
      lastAttemptAt: attempts.completedAt,
    };
  });
}
async function teacherQuizzes(query: string): Promise<Row[]> {
  const { client } = await currentUser();
  const quizzes = await listRows('quizzes', query, ['id', 'course_id', 'status']);
  if (!quizzes.length) return [];
  const quizIds = quizzes.map((quiz: Row) => quiz.id);
  const courseIds = Array.from(new Set(quizzes.map((quiz: Row) => quiz.courseId)));
  const [coursesResult, questionsResult, attemptsResult] = await Promise.all([
    client.from('courses').select('id,title').in('id', courseIds),
    client.from('questions').select('quiz_id').in('quiz_id', quizIds),
    client.from('quiz_attempts').select('quiz_id').in('quiz_id', quizIds),
  ]);
  throwError(coursesResult.error, 'Loading quiz course titles');
  throwError(questionsResult.error, 'Counting quiz questions');
  throwError(attemptsResult.error, 'Counting quiz attempts');
  const courses = new Map((coursesResult.data || []).map((course: Row) => [course.id, course]));
  const questionCounts = new Map<string, number>();
  (questionsResult.data || []).forEach((question: Row) => questionCounts.set(question.quiz_id, (questionCounts.get(question.quiz_id) || 0) + 1));
  const attemptCounts = new Map<string, number>();
  (attemptsResult.data || []).forEach((attempt: Row) => attemptCounts.set(attempt.quiz_id, (attemptCounts.get(attempt.quiz_id) || 0) + 1));
  return quizzes.map((quiz: Row) => ({
    ...quiz,
    course: courses.get(quiz.courseId) || { id: quiz.courseId, title: 'Unknown Course' },
    _count: { questions: questionCounts.get(quiz.id) || 0, attempts: attemptCounts.get(quiz.id) || 0 },
  }));
}
async function teacherSubmissions(query: string): Promise<Row[]> {
  const { client } = await currentUser();
  const params = queryParams(query);
  let assignmentsRequest = client.from('assignments').select('*');
  if (params.get('assignmentId')) assignmentsRequest = assignmentsRequest.eq('id', params.get('assignmentId') as string);
  else if (params.get('courseId')) assignmentsRequest = assignmentsRequest.eq('course_id', params.get('courseId') as string);
  const { data: assignments, error: assignmentsError } = await assignmentsRequest;
  throwError(assignmentsError, 'Loading submission assignments');
  if (!assignments?.length) return [];
  const assignmentById = new Map(assignments.map((assignment: Row) => [assignment.id, assignment]));
  const assignmentIds = assignments.map((assignment: Row) => assignment.id);
  const { data: submissions, error: submissionsError } = await client.from('submissions')
    .select('*')
    .in('assignment_id', assignmentIds)
    .order('submitted_at', { ascending: false });
  throwError(submissionsError, 'Loading submissions');
  if (!submissions?.length) return [];
  const studentIds = Array.from(new Set(submissions.map((submission: Row) => submission.student_id)));
  const courseIds = Array.from(new Set(assignments.map((assignment: Row) => assignment.course_id)));
  const [profilesResult, coursesResult] = await Promise.all([
    client.from('public_profiles').select('id,name,avatar,role').in('id', studentIds),
    client.from('courses').select('id,title').in('id', courseIds),
  ]);
  throwError(profilesResult.error, 'Loading submission student profiles');
  throwError(coursesResult.error, 'Loading submission course titles');
  const profiles = new Map((profilesResult.data || []).map((profile: Row) => [profile.id, profile]));
  const courses = new Map((coursesResult.data || []).map((course: Row) => [course.id, course]));
  return submissions.map((submission: Row) => {
    const assignment = assignmentById.get(submission.assignment_id) as Row;
    const profile = profiles.get(submission.student_id) as Row | undefined;
    const course = courses.get(assignment.course_id) as Row | undefined;
    return {
      ...mapRow('submissions', submission),
      user: { id: submission.student_id, name: profile?.name || '', avatar: profile?.avatar ?? null },
      assignment: {
        ...mapRow('assignments', assignment),
        course: course ? { id: course.id, title: course.title } : { id: assignment.course_id, title: '' },
      },
    };
  });
}
async function updateQuestionOrder(quizId: string, questions: Array<{ id: string; order: number }>): Promise<void> {
  const client = getSupabaseClient();
  for (const q of questions) { const { error } = await client.from('questions').update({ order: q.order }).eq('id', q.id).eq('quiz_id', quizId); throwError(error, 'Reordering quiz questions'); }
}

export const api = {
  register: async (name: string, email: string, password: string, role: UserRole) => {
    if (role !== 'STUDENT') throw new Error('Teacher and admin roles cannot be self-assigned during registration.');
    const client = getSupabaseClient();
    const { data, error } = await client.auth.signUp({ email, password, options: { data: { name } } });
    throwError(error, 'Registering account');
    if (!data.user) throw new Error('Supabase Auth did not return the registered user.');
    return response({
      token: data.session?.access_token || '',
      user: mapUser({ id: data.user.id, name, email, role: 'STUDENT', created_at: data.user.created_at }, data.user),
    }, 201);
  },
  login: async (email: string, password: string) => {
    const { data, error } = await getSupabaseClient().auth.signInWithPassword({ email, password });
    throwError(error, 'Signing in');
    if (!data.user) throw new Error('Supabase Auth did not return the signed-in user.');
    return response({ token: data.session?.access_token || '', user: await profileFor(data.user) });
  },
  me: async () => { const { user } = await currentUser(); return response(await profileFor(user)); },
  getSettings: async () => response({ success: true, data: { user: (await api.me()).data } }),
  updateSettingsProfile: async (data: UpdateProfileData) => {
    const { client, user } = await currentUser();
    const { data: profile, error } = await client.from('profiles').update(dbFields(data)).eq('id', user.id).select('*').single();
    throwError(error, 'Updating profile');
    return response({ success: true, data: { user: mapUser(profile, user) } });
  },
  uploadAvatar: async (formData: FormData) => {
    const uploaded = await upload(getFile(formData), 'lms-media', 'avatars');
    const { client, user } = await currentUser();
    const { data, error } = await client.from('profiles').update({ avatar: uploaded.url }).eq('id', user.id).select('*').single();
    throwError(error, 'Saving avatar URL');
    return response({ success: true, data: { user: mapUser(data, user), avatarUrl: uploaded.url } });
  },
  updateNotifications: async (data: UpdateNotificationsData) => response({ success: true, data: { user: await updatePreferences(data) } }),
  updatePrivacy: async (data: UpdatePrivacyData) => response({ success: true, data: { user: await updatePreferences(data) } }),
  deleteAvatar: async () => {
    const { client, user } = await currentUser();
    const { data: profile, error: readError } = await client.from('profiles').select('avatar').eq('id', user.id).single();
    throwError(readError, 'Loading avatar');
    const marker = '/storage/v1/object/public/lms-media/';
    const index = String(profile?.avatar || '').indexOf(marker);
    if (index >= 0) {
      const path = decodeURIComponent(String(profile?.avatar).slice(index + marker.length));
      const { error } = await client.storage.from('lms-media').remove([path]);
      throwError(error, 'Removing avatar file');
    }
    const { error } = await client.from('profiles').update({ avatar: null }).eq('id', user.id);
    throwError(error, 'Clearing avatar URL');
    return response({ user: await profileFor(user) });
  },
  changePassword: async (data: ChangePasswordData) => {
    const { client, user } = await currentUser();
    if (!user.email) throw new Error('The signed-in account has no email address to verify its current password.');
    const { error: verifyError } = await client.auth.signInWithPassword({ email: user.email, password: data.currentPassword });
    throwError(verifyError, 'Verifying current password');
    const { data: updated, error } = await client.auth.updateUser({ password: data.newPassword });
    throwError(error, 'Changing password');
    if (!updated.user) throw new Error('Supabase Auth did not confirm the password update.');
    return response(undefined);
  },
  getUsers: async (query = '') => response(await listRows('profiles', query, ['role', 'id'])),
  getUserById: async (id: string) => response(await getRow('profiles', id)),
  updateUser: async (id: string, data: Partial<User>) => {
    const values: Row = { ...data };
    for (const key of ['id', 'email', 'createdAt', 'updatedAt', 'emailVerified']) delete values[key];
    const { client, user } = await currentUser();
    if (values.role !== undefined) {
      const { data: current, error: profileError } = await client.from('profiles').select('role').eq('id', user.id).single();
      throwError(profileError, 'Checking role update permission');
      if (current?.role !== 'ADMIN') throw new Error('Only an administrator can change user roles.');
    }
    const { data: profile, error } = await client.from('profiles').update(dbFields(values)).eq('id', id).select('*').single();
    throwError(error, 'Updating user profile');
    return response(mapUser(profile));
  },
  deleteUser: async (id: string) => {
    const { data, error } = await getSupabaseClient().rpc('delete_account', { target_user_id: id });
    throwError(error, 'Deleting account');
    return response(data);
  },
  deleteMe: async () => {
    const { user, client } = await currentUser();
    const { data, error } = await client.rpc('delete_account', { target_user_id: user.id });
    throwError(error, 'Deleting your account');
    return response(data);
  },

  getCourses: async (query = '') => response(await listCourses(query, undefined, false, true)),
  getCourseById: async (id: string) => {
    const course = await getRow('courses', id) as Row;
    return response({ ...course, ...await courseCurriculum(id, false) });
  },
  createCourse: async (data: CreateCourseData) => {
    const { user } = await currentUser();
    return response(await insertRow('courses', { ...data, isPublished: false, teacherId: user.id }), 201);
  },
  updateCourse: async (id: string, data: UpdateCourseData) => response(await updateRow('courses', id, data)),
  deleteCourse: async (id: string) => { await deleteRow('courses', id); return response(null); },
  enrollCourse: async (id: string) => {
    const { client } = await currentUser();
    const { data, error } = await client.rpc('request_course_enrollment', { target_course_id: id });
    throwError(error, 'Submitting enrollment request');
    const result = data as Row;
    const request = mapRow('enrollment_requests', result);
    return response({
      success: true,
      message: result.alreadyEnrolled === true ? 'Already enrolled.' : 'Enrollment request submitted.',
      data: { request, alreadyEnrolled: result.alreadyEnrolled === true },
    }, request.status === 'PENDING' ? 201 : 200);
  },
  unenrollCourse: async (id: string) => {
    const { client } = await currentUser();
    const { data, error } = await client.rpc('unenroll_from_course', { target_course_id: id });
    throwError(error, 'Unenrolling from course');
    return response(data);
  },
  getCourseStudents: async (id: string) => {
    const client = getSupabaseClient();
    const { data, error } = await client.from('enrollments').select('user_id,enrolled_at').eq('course_id', id).order('enrolled_at', { ascending: false });
    throwError(error, 'Loading course enrollments');
    const enrollments = data || [];
    const ids = Array.from(new Set(enrollments.map((row: Row) => row.user_id)));
    if (!ids.length) return response([] as User[]);
    const { data: profiles, error: profileError } = await client.from('public_profiles').select('*').in('id', ids);
    throwError(profileError, 'Loading enrolled student profiles');
    const profileMap = new Map((profiles || []).map((row: Row) => [row.id, mapUser(row)]));
    return response(enrollments.flatMap((enrollment: Row) => {
      const student = profileMap.get(enrollment.user_id);
      return student ? [{ ...student, enrolledAt: enrollment.enrolled_at }] : [];
    }));
  },
  getEnrolledCourses: async () => api.getMyCourses(),
  getMyEnrollmentCourseIds: async () => {
    const { client, user } = await currentUser();
    const { data, error } = await client.from('enrollments').select('course_id').eq('user_id', user.id);
    throwError(error, 'Loading your course enrollments');
    return response((data || []).map((row: Row) => String(row.course_id)));
  },
  getMyCourses: async () => {
    const { client, user } = await currentUser();
    const { data, error } = await client.from('enrollments').select('course:courses(*)').eq('user_id', user.id);
    throwError(error, 'Loading enrolled courses');
    return response({ success: true, data: { courses: (data || []).map((row: Row) => mapRow('courses', row.course)).filter(Boolean) } });
  },
  getMyEnrollmentRequests: async () => {
    const { client, user } = await currentUser();
    const { data, error } = await client.from('enrollment_requests').select('*').eq('user_id', user.id);
    throwError(error, 'Loading enrollment requests');
    const requests = await enrichEnrollmentRequests(data || []);
    return response({ success: true, data: { requests } });
  },
  admin: {
    getDashboard: async () => response(await dashboard('ADMIN')),
    getCourses: async (query = '') => response(await listCourses(query, undefined, true)),
    getStudents: async (query = '') => response(await listRows('profiles', `${query}${query ? '&' : '?'}role=STUDENT`, ['role', 'id'])),
    getEnrollmentRequests: async (query = '') => response(await enrollmentRequests(query)),
    getEnrollmentRequestStats: async () => {
      const rows = await listRows('enrollment_requests', '', ['status']);
      const stats = { pending: 0, approved: 0, rejected: 0, total: rows.length };
      rows.forEach((row: Row) => {
        const key = String(row.status).toLowerCase();
        if (key === 'pending') stats.pending++;
        if (key === 'approved') stats.approved++;
        if (key === 'rejected') stats.rejected++;
      });
      return response({ data: { stats } });
    },
    approveEnrollmentRequest: async (id: string, adminNote?: string) => {
      const client = getSupabaseClient();
      const { error } = await client.rpc('review_enrollment_request', {
        request_id: id, new_status: 'APPROVED', note: adminNote ?? null,
      });
      throwError(error, 'Approving enrollment request');
      return response({ success: true, data: { request: await getRow('enrollment_requests', id) } });
    },
    rejectEnrollmentRequest: async (id: string, adminNote?: string) => {
      const client = getSupabaseClient();
      const { error } = await client.rpc('review_enrollment_request', {
        request_id: id, new_status: 'REJECTED', note: adminNote ?? null,
      });
      throwError(error, 'Rejecting enrollment request');
      return response({ success: true, data: { request: await getRow('enrollment_requests', id) } });
    },
    deleteEnrollmentRequest: async (id: string) => { await deleteRow('enrollment_requests', id); return response(null); },
  },
  getStudentDashboard: async () => response(await dashboard('STUDENT')),
  getTeacherDashboard: async () => response(await dashboard('TEACHER')),
  getAdminDashboard: async () => response(await dashboard('ADMIN')),

  getModules: async (courseId: string) => response(await listRows('modules', `?courseId=${encodeURIComponent(courseId)}`, ['course_id'])),
  getModuleById: async (id: string) => response(await getRow('modules', id)),
  createModule: async (data: CreateModuleData) => response(await insertRow('modules', data), 201),
  updateModule: async (id: string, data: UpdateModuleData) => response(await updateRow('modules', id, data)),
  deleteModule: async (id: string) => { await deleteRow('modules', id); return response(null); },
  getLessons: async (moduleId: string) => response(await listRows('lessons', `?moduleId=${encodeURIComponent(moduleId)}`, ['module_id'])),
  getLessonById: async (id: string) => response(await getRow('lessons', id)),
  createLesson: async (data: CreateLessonData) => response(await insertRow('lessons', data), 201),
  updateLesson: async (id: string, data: UpdateLessonData) => response(await updateRow('lessons', id, data)),
  deleteLesson: async (id: string) => { await deleteRow('lessons', id); return response(null); },

  getAssignments: async (query = '') => response(await listRows('assignments', query, ['id', 'course_id', 'is_published'])),
  getAssignmentById: async (id: string) => response(await getRow('assignments', id)),
  createAssignment: async (data: CreateAssignmentData) => {
    return response(await insertRow('assignments', data, row => mapRow('assignments', row), { maxPoints: 'max_points' }), 201);
  },
  updateAssignment: async (id: string, data: UpdateAssignmentData) => {
    return response(await updateRow('assignments', id, data, row => mapRow('assignments', row), { maxPoints: 'max_points' }));
  },
  deleteAssignment: async (id: string) => { await deleteRow('assignments', id); return response(null); },
  getSubmissions: async (query = '') => response(await teacherSubmissions(query)),
  getSubmissionById: async (id: string) => response(await getRow('submissions', id)),
  createSubmission: async (data: CreateSubmissionData) => {
    const { user } = await currentUser();
    return response(await insertRow('submissions', { ...data, studentId: user.id, status: 'SUBMITTED' }, row => mapRow('submissions', row)), 201);
  },
  gradeSubmission: async (id: string, data: GradeSubmissionData) => response(await changeSubmissionGrade(id, data)),
  bulkGradeSubmissions: async (data: BulkGradeSubmissionsData) => { for (const row of data.grades) await changeSubmissionGrade(row.submissionId, row); return response(undefined); },
  getQuizzes: async (query = '') => response(await studentQuizzes(query)),
  getStudentQuestions: async (quizId: string) => {
    const { data, error } = await getSupabaseClient().from('student_quiz_questions').select('*').eq('quiz_id', quizId).order('order');
    throwError(error, 'Loading student quiz questions');
    return response((data || []).map((row: Row) => mapRow('student_quiz_questions', row)));
  },
  submitQuiz: async (quizId: string, answers: Array<{ questionId: string; selectedOption: number }>) => {
    const serializedAnswers = answers.map(answer => ({
      questionId: answer.questionId,
      selectedOption: String(answer.selectedOption),
    }));
    const { data, error } = await getSupabaseClient().rpc('submit_quiz_attempt', { quiz_id: quizId, answers: serializedAnswers });
    throwError(error, 'Submitting quiz attempt');
    return response(data);
  },
  getAttendance: async (query = '') => response(await listRows('attendance', query, ['id', 'course_id', 'user_id', 'date', 'status'])),
  getAttendanceSummary: async (query = '') => response(await attendanceSummary(query)),
  markAttendance: async (data: MarkAttendanceData) => response(await insertRow('attendance', { ...data, status: data.status.toUpperCase() }), 201),
  markBulkAttendance: async (data: BulkAttendanceData) => {
    const values = data.records.map(row => ({ course_id: data.courseId, user_id: row.userId, date: data.date, status: row.status.toUpperCase() }));
    const { data: rows, error } = await getSupabaseClient().from('attendance').upsert(values, { onConflict: 'user_id,course_id,date' }).select('*');
    throwError(error, 'Saving bulk attendance');
    return response((rows || []).map((row: Row) => mapRow('attendance', row)), 201);
  },
  updateAttendance: async (id: string, data: UpdateAttendanceData) => response(await updateRow('attendance', id, { ...data, status: data.status?.toUpperCase() })),
  getGrades: async (query = '') => response(await listRows('grades', query, ['id', 'course_id', 'user_id', 'type'])),
  getGradebook: async (courseId: string) => response(await gradebook(courseId)),
  createGrade: async (data: CreateGradeData) => response(await insertRow('grades', {
    courseId: data.courseId, userId: data.studentId, assignmentId: data.assignmentId,
    title: 'Grade', notes: data.notes, score: data.value,
  }, row => mapRow('grades', row)), 201),
  updateGrade: async (id: string, data: UpdateGradeData) => response(await updateRow('grades', id, { score: data.value, notes: data.notes }, row => mapRow('grades', row))),
  deleteGrade: async (id: string) => { await deleteRow('grades', id); return response(null); },
  getProgress: async (query = '') => {
    const params = queryParams(query), { user } = await currentUser();
    const userId = params.get('userId') || params.get('studentId') || user.id;
    return response(await listRows('progress', `?userId=${encodeURIComponent(userId)}`, ['user_id', 'lesson_id']));
  },
  getAllCoursesSummary: async () => response(await progressSummary()),
  getCourseSummary: async (courseId: string) => response(await courseProgressSummary(courseId)),
  markLessonComplete: async (lessonId: string) => {
    const { user } = await currentUser();
    const { error } = await getSupabaseClient().from('progress').upsert({ user_id: user.id, lesson_id: lessonId, completed: true, completed_at: new Date().toISOString() }, { onConflict: 'user_id,lesson_id' });
    throwError(error, 'Marking lesson complete');
    return response(undefined);
  },
  unmarkLessonComplete: async (lessonId: string) => {
    const { client, user } = await currentUser();
    const { error } = await client.from('progress').delete().eq('user_id', user.id).eq('lesson_id', lessonId);
    throwError(error, 'Unmarking lesson complete');
    return response(undefined);
  },
  getNotifications: async (query = '') => {
    const { user } = await currentUser();
    return response(await listRows('notifications', `${query}${query ? '&' : '?'}userId=${encodeURIComponent(user.id)}`, ['user_id', 'is_read']));
  },
  markNotificationRead: async (id: string) => response(await updateRow('notifications', id, { isRead: true })),
  markAllNotificationsRead: async () => {
    const { client, user } = await currentUser();
    const { error } = await client.from('notifications').update({ is_read: true }).eq('user_id', user.id).eq('is_read', false);
    throwError(error, 'Marking notifications read');
    return response(undefined);
  },
  deleteNotification: async (id: string) => { await deleteRow('notifications', id); return response(null); },
  getMessages: async (query = '') => {
    void query;
    const { user } = await currentUser();
    const { data, error } = await getSupabaseClient().from('messages').select('*').or(`sender_id.eq.${user.id},receiver_id.eq.${user.id}`).order('created_at', { ascending: false });
    throwError(error, 'Loading messages');
    return response((data || []).map((row: Row) => mapRow('messages', row)));
  },
  getMessageById: async (id: string) => response(await getRow('messages', id)),
  sendMessage: async (data: SendMessageData) => {
    const { user } = await currentUser();
    return response(await insertRow('messages', { senderId: user.id, receiverId: data.recipientId, content: data.content }), 201);
  },
  deleteMessage: async (id: string) => { await deleteRow('messages', id); return response(null); },
  getDiscussions: async (query = '') => response(await discussions(query)),
  getDiscussionById: async (id: string) => response(await discussionById(id)),
  createDiscussion: async (data: CreateDiscussionData) => {
    const { user } = await currentUser();
    const created = await insertRow('discussions', { ...data, userId: user.id }) as Row;
    return response(await discussionById(created.id), 201);
  },
  addDiscussionReply: async (id: string, content: string, file?: File) => {
    const { user } = await currentUser();
    const imageUrl = file ? (await upload(file, 'lms-media', 'discussion-replies')).url : undefined;
    return response(await insertRow('discussion_replies', { discussionId: id, userId: user.id, content, imageUrl }), 201);
  },
  addReply: async (id: string, content: string) => api.addDiscussionReply(id, content),
  updateDiscussion: async (id: string, data: { title?: string; content?: string; tag?: string; courseId?: string }) => {
    await updateRow('discussions', id, { title: data.title, content: data.content, category: data.tag?.toUpperCase() });
    return response(await discussionById(id));
  },
  deleteDiscussion: async (id: string) => { await deleteRow('discussions', id); return response(null); },
  replyToThread: async (id: string, data: { content: string }) => api.addDiscussionReply(id, data.content),
  createThread: async (data: { title: string; content: string; tag: string; courseId: string }) => {
    const { user } = await currentUser();
    const created = await insertRow('discussions', { ...data, category: data.tag.toUpperCase(), userId: user.id }) as Row;
    return response(await discussionById(created.id), 201);
  },
  updateThread: async (id: string, data: { title: string; content: string; tag: string; courseId: string }) => api.updateDiscussion(id, data),
  deleteThread: async (id: string) => api.deleteDiscussion(id),
  setDiscussionPinned: async (id: string, isPinned: boolean) => response(await updateRow('discussions', id, { isPinned })),
  likeReply: async (_threadId: string, _replyId: string) => {
    void _threadId;
    const { client, user } = await currentUser();
    const { data: existing, error: readError } = await client.from('discussion_reply_likes')
      .select('reply_id')
      .eq('reply_id', _replyId)
      .eq('user_id', user.id)
      .maybeSingle();
    throwError(readError, 'Checking reply like');
    if (existing) {
      const { error } = await client.from('discussion_reply_likes')
        .delete()
        .eq('reply_id', _replyId)
        .eq('user_id', user.id);
      throwError(error, 'Removing reply like');
    } else {
      const { error } = await client.from('discussion_reply_likes')
        .insert({ reply_id: _replyId, user_id: user.id });
      throwError(error, 'Liking reply');
    }
    return response(undefined);
  },
  lockThread: async (id: string) => {
    const thread = await getRow('discussions', id) as Row;
    const isLocked = !thread.isLocked;
    await updateRow('discussions', id, { isLocked });
    return response({ data: { isLocked, ...(isLocked ? { status: 'locked' } : {}) } });
  },
  publishThread: async (id: string) => {
    const thread = await getRow('discussions', id) as Row;
    const isVisible = !thread.isVisible;
    await updateRow('discussions', id, { isVisible });
    return response({ data: { isVisible } });
  },
  getAnnouncements: async (query = '') => response(await listRows('announcements', query, ['id', 'course_id'])),
  createAnnouncement: async (data: CreateAnnouncementData) => response(await insertRow('announcements', data), 201),
  updateAnnouncement: async (id: string, data: UpdateAnnouncementData) => response(await updateRow('announcements', id, data)),
  deleteAnnouncement: async (id: string) => { await deleteRow('announcements', id); return response(null); },
  uploadVideo: async (file: File): Promise<ApiResponse<{ url: string; publicId: string; duration: number }>> => {
    const duration = await getVideoDuration(file);
    const fileInfo = await upload(file, 'lms-media', 'videos');
    return response({ url: fileInfo.url, publicId: fileInfo.path, duration }, 201);
  },
  teacher: {
    getDashboard: async () => response(await dashboard('TEACHER')),
    getCourses: async (query = '') => response(await teacherCourses(query)),
    getEnrollmentRequests: async (courseId: string) => response(await enrollmentRequests(
      `?courseId=${encodeURIComponent(courseId)}&status=PENDING`,
    )),
    reviewEnrollmentRequest: async (id: string, status: 'APPROVED' | 'REJECTED', note?: string) => {
      const { data, error } = await getSupabaseClient().rpc('review_enrollment_request', {
        request_id: id,
        new_status: status,
        note: note ?? null,
      });
      throwError(error, status === 'APPROVED' ? 'Approving enrollment request' : 'Rejecting enrollment request');
      return response(data);
    },
    getCourseById: async (id: string) => response(await getRow('courses', id)),
    createCourse: async (data: CreateCourseData) => api.createCourse(data),
    updateCourse: async (id: string, data: UpdateCourseData) => api.updateCourse(id, data),
    deleteCourse: async (id: string) => api.deleteCourse(id),
    toggleCoursePublish: async (id: string) => { const course = await getRow('courses', id) as Row; return response(await updateRow('courses', id, { isPublished: !course.isPublished })); },
    getCourseStudents: async (courseId: string) => api.getCourseStudents(courseId),
    removeStudentFromCourse: async (courseId: string, userId: string) => {
      const { data, error } = await getSupabaseClient().rpc('remove_student_from_course', {
        target_course_id: courseId,
        target_user_id: userId,
      });
      throwError(error, 'Removing student from course');
      return response(data);
    },
    getCourseModules: async (courseId: string) => response(await courseModules(courseId, true)),
    createModule: async (courseId: string, data: Omit<CreateModuleData, 'courseId'>) => api.createModule({ ...data, courseId }),
    reorderModules: async (courseId: string, data: ReorderModulesData) => {
      const client = getSupabaseClient();
      for (let i = 0; i < data.moduleIds.length; i++) { const { error } = await client.from('modules').update({ order: i }).eq('id', data.moduleIds[i]).eq('course_id', courseId); throwError(error, 'Reordering modules'); }
      return response(undefined);
    },
    updateModule: async (id: string, data: UpdateModuleData) => api.updateModule(id, data),
    deleteModule: async (id: string) => api.deleteModule(id),
    getModuleLessons: async (moduleId: string) => api.getLessons(moduleId),
    createLesson: async (moduleId: string, data: Omit<CreateLessonData, 'moduleId'>) => api.createLesson({ ...data, moduleId }),
    reorderLessons: async (moduleId: string, data: ReorderLessonsData) => {
      const client = getSupabaseClient();
      for (let i = 0; i < data.lessonIds.length; i++) { const { error } = await client.from('lessons').update({ order: i }).eq('id', data.lessonIds[i]).eq('module_id', moduleId); throwError(error, 'Reordering lessons'); }
      return response(undefined);
    },
    updateLesson: async (id: string, data: UpdateLessonData) => api.updateLesson(id, data),
    deleteLesson: async (id: string) => api.deleteLesson(id),
    getAssignments: async (query = '') => response(await listRows('assignments', query, ['id', 'course_id', 'is_published'])),
    getAssignmentById: async (id: string) => api.getAssignmentById(id),
    createAssignment: async (data: CreateAssignmentData) => api.createAssignment(data),
    updateAssignment: async (id: string, data: UpdateAssignmentData) => api.updateAssignment(id, data),
    uploadFile: async (formData: FormData) => response({ url: (await upload(getFile(formData), 'lms-private', 'files', true)).url }, 201),
    deleteAssignment: async (id: string) => api.deleteAssignment(id),
    getSubmissions: async (query = '') => response(await listRows('submissions', query, ['id', 'assignment_id', 'student_id', 'status'])),
    getSubmissionById: async (id: string) => api.getSubmissionById(id),
    gradeSubmission: async (id: string, data: GradeSubmissionData) => api.gradeSubmission(id, data),
    bulkGradeSubmissions: async (data: BulkGradeSubmissionsData) => api.bulkGradeSubmissions(data),
    getQuizzes: async (query = '') => response(await teacherQuizzes(query)),
    getQuizById: async (id: string) => {
      const { client } = await currentUser();
      const [quiz, questionsResult, attempts] = await Promise.all([
        getRow('quizzes', id),
        client.from('questions').select('*').eq('quiz_id', id).order('order'),
        loadQuizAttempts(id),
      ]);
      throwError(questionsResult.error, 'Loading quiz questions');
      const mappedQuestions = (questionsResult.data || []).map(mapQuestion);
      const { data: course, error: courseError } = await client.from('courses').select('id,title').eq('id', (quiz as Row).courseId).maybeSingle();
      throwError(courseError, 'Loading quiz course');
      return response({
        ...quiz,
        course: course || { id: (quiz as Row).courseId, title: 'Unknown Course' },
        questions: mappedQuestions,
        attempts,
        _count: { questions: mappedQuestions.length, attempts: attempts.length },
      });
    },
    createQuiz: async (data: CreateQuizData) => {
      return response(await insertRow('quizzes', { ...data, status: 'DRAFT' }), 201);
    },
    updateQuiz: async (id: string, data: UpdateQuizData) => {
      const values: Row = { ...data };
      if (data.isPublished !== undefined) {
        values.status = data.isPublished ? 'PUBLISHED' : 'DRAFT';
        values.isPublished = data.isPublished;
      }
      delete values.isPublished;
      const isPublished = data.isPublished;
      if (isPublished !== undefined) values.is_published = isPublished;
      return response(await updateRow('quizzes', id, values));
    },
    deleteQuiz: async (id: string) => { await deleteRow('quizzes', id); return response(null); },
    toggleQuizPublish: async (id: string) => {
      const quiz = await getRow('quizzes', id) as Row;
      const isPublished = !(quiz.isPublished && quiz.status === 'PUBLISHED');
      return response(await updateRow('quizzes', id, { status: isPublished ? 'PUBLISHED' : 'DRAFT', isPublished }));
    },
    getQuizQuestions: async (quizId: string) => {
      const { data, error } = await getSupabaseClient().from('questions').select('*').eq('quiz_id', quizId).order('order');
      throwError(error, 'Loading teacher quiz questions');
      return response((data || []).map(mapQuestion));
    },
    addQuestion: async (quizId: string, data: CreateQuestionData) => response(await insertRow('questions', { quizId, ...questionFields(data) }, mapQuestion), 201),
    bulkAddQuestions: async (quizId: string, data: BulkAddQuestionsData) => {
      const values = data.questions.map((q, order) => ({ quiz_id: quizId, text: q.text, image_url: q.imageUrl, options: q.options, correct_option: String(q.correctOption), explanation: q.explanation, points: q.points ?? 1, order }));
      const { data: rows, error } = await getSupabaseClient().from('questions').insert(values).select('*');
      throwError(error, 'Adding quiz questions');
      return response((rows || []).map(mapQuestion), 201);
    },
    replaceQuizQuestions: async (quizId: string, data: BulkAddQuestionsData) => {
      const questions = data.questions.map((question, order) => ({
        ...question,
        correctOption: String(question.correctOption),
        points: question.points ?? 1,
        order,
      }));
      const { error } = await getSupabaseClient().rpc('replace_quiz_questions', {
        quiz_id: quizId,
        new_questions: questions,
      });
      throwError(error, 'Replacing quiz questions');
      const { data: rows, error: readError } = await getSupabaseClient().from('questions').select('*').eq('quiz_id', quizId).order('order');
      throwError(readError, 'Loading replaced quiz questions');
      return response((rows || []).map(mapQuestion));
    },
    reorderQuestions: async (quizId: string, questions: Array<{ id: string; order: number }>) => { await updateQuestionOrder(quizId, questions); return response(undefined); },
    getQuizAttempts: async (quizId: string) => {
      return response(await loadQuizAttempts(quizId));
    },
    updateQuestion: async (id: string, data: UpdateQuestionData) => response(await updateRow('questions', id, questionFields(data), mapQuestion)),
    deleteQuestion: async (id: string) => { await deleteRow('questions', id); return response(null); },
    getAttendance: async (query = '') => response(await listRows('attendance', query, ['id', 'course_id', 'user_id', 'date', 'status'])),
    getAttendanceSummary: async (query = '') => response(await attendanceSummary(query)),
    markAttendance: async (data: MarkAttendanceData) => api.markAttendance(data),
    markBulkAttendance: async (data: BulkAttendanceData) => api.markBulkAttendance(data),
    getAnnouncements: async (query = '') => response(await listRows('announcements', query, ['id', 'course_id'])),
    createAnnouncement: async (data: CreateAnnouncementData) => api.createAnnouncement(data),
    updateAnnouncement: async (id: string, data: UpdateAnnouncementData) => api.updateAnnouncement(id, data),
    deleteAnnouncement: async (id: string) => api.deleteAnnouncement(id),
    getGrades: async (query = '') => response(await listRows('grades', query, ['id', 'course_id', 'user_id', 'type'])),
    getGradebook: async (courseId: string) => api.getGradebook(courseId),
    createGrade: async (data: CreateGradeData) => api.createGrade(data),
    updateGrade: async (id: string, data: UpdateGradeData) => api.updateGrade(id, data),
    deleteGrade: async (id: string) => api.deleteGrade(id),
    getAllStudents: async (query = '') => response(await listRows('public_profiles', `${query}${query ? '&' : '?'}role=STUDENT`, ['role', 'id'], row => mapUser(row))),
    getStudentProgress: async (userId: string) => response(await listRows('progress', `?userId=${encodeURIComponent(userId)}`, ['user_id', 'lesson_id'])),
  },
};

async function dashboard(role: UserRole): Promise<Row> {
  const { user, client } = await currentUser();
  if (role === 'TEACHER') {
    const { courses } = await teacherCourses('');
    const courseIds = courses.map((course: Row) => course.id);
    const [assignmentsResult, enrollmentsResult, notificationResult] = await Promise.all([
      courseIds.length ? client.from('assignments').select('id,title,course_id').in('course_id', courseIds) : { data: [], error: null },
      courseIds.length ? client.from('enrollments').select('user_id,course_id,enrolled_at').in('course_id', courseIds).order('enrolled_at', { ascending: false }) : { data: [], error: null },
      client.from('notifications').select('id', { count: 'exact', head: true }).eq('user_id', user.id).eq('is_read', false),
    ]);
    throwError(assignmentsResult.error, 'Loading teacher assignments');
    throwError(enrollmentsResult.error, 'Loading course enrollments');
    throwError(notificationResult.error, 'Loading unread notifications');
    const assignments = assignmentsResult.data || [], enrollments = enrollmentsResult.data || [];
    const assignmentIds = assignments.map((row: Row) => row.id);
    const [submissionsResult, profilesResult] = await Promise.all([
      assignmentIds.length ? client.from('submissions').select('*').in('assignment_id', assignmentIds).in('status', ['SUBMITTED', 'LATE']) : { data: [], error: null },
      enrollments.length ? client.from('public_profiles').select('id,name,role,avatar').in('id', Array.from(new Set(enrollments.map((row: Row) => row.user_id)))) : { data: [], error: null },
    ]);
    throwError(submissionsResult.error, 'Loading pending submissions');
    throwError(profilesResult.error, 'Loading enrolled student metadata');
    const courseMap = new Map(courses.map((course: Row) => [course.id, course]));
    const assignmentMap = new Map(assignments.map((assignment: Row) => [assignment.id, assignment]));
    const profileMap = new Map((profilesResult.data || []).map((profile: Row) => [profile.id, profile]));
    const pendingGrading = (submissionsResult.data || []).map((submission: Row) => {
      const assignment = assignmentMap.get(submission.assignment_id) as Row | undefined;
      const course = assignment && courseMap.get(assignment.course_id) as Row | undefined;
      const student = profileMap.get(submission.student_id) as Row | undefined;
      return {
        id: submission.id, submittedAt: submission.submitted_at,
        user: { id: submission.student_id, name: student?.name || '' },
        assignment: { id: assignment?.id, title: assignment?.title || '', course: { id: course?.id, title: course?.title || '' } },
      };
    });
    const recent = enrollments.slice(0, 5);
    const recentProfiles = profileMap;
    const recentEnrollments = recent.map((enrollment: Row) => {
      const student = recentProfiles.get(enrollment.user_id) as Row | undefined;
      const course = courseMap.get(enrollment.course_id) as Row | undefined;
      return {
        user: { id: enrollment.user_id, name: student?.name || '', email: '', avatar: student?.avatar },
        course: { id: enrollment.course_id, title: course?.title || '' },
        enrolledAt: enrollment.enrolled_at,
      };
    });
    return {
      stats: {
        courses: courses.length,
        totalStudents: new Set(enrollments.map((row: Row) => row.user_id)).size,
        pendingSubmissions: pendingGrading.length,
        unreadNotifications: notificationResult.count || 0,
      },
      pendingGrading, recentEnrollments, courses,
    };
  }
  if (role === 'ADMIN') {
    const [coursesResult, profilesResult, requestsResult] = await Promise.all([
      client.from('courses').select('id'),
      client.from('profiles').select('id,role'),
      client.from('enrollment_requests').select('status'),
    ]);
    throwError(coursesResult.error, 'Loading admin course summary');
    throwError(profilesResult.error, 'Loading admin user summary');
    throwError(requestsResult.error, 'Loading admin enrollment summary');
    const users = profilesResult.data || [], requests = requestsResult.data || [];
    return {
      stats: {
        courses: (coursesResult.data || []).length,
        students: users.filter((row: Row) => row.role === 'STUDENT').length,
        teachers: users.filter((row: Row) => row.role === 'TEACHER').length,
        pendingEnrollmentRequests: requests.filter((row: Row) => row.status === 'PENDING').length,
      },
    };
  }
  const { data: enrollments, error } = await client.from('enrollments').select('course:courses(id,title,modules(id,lessons(id)))').eq('user_id', user.id);
  throwError(error, 'Loading student dashboard courses');
  const courses = (enrollments || []).map((row: Row) => row.course).filter(Boolean);
  const courseIds = courses.map((course: Row) => course.id);
  const [progressResult, assignmentsResult, submissionsResult, notificationsResult] = await Promise.all([
    client.from('progress').select('completed').eq('user_id', user.id),
    courseIds.length ? client.from('assignments').select('id').in('course_id', courseIds) : { data: [], error: null },
    client.from('submissions').select('assignment_id').eq('student_id', user.id),
    client.from('notifications').select('id', { count: 'exact', head: true }).eq('user_id', user.id).eq('is_read', false),
  ]);
  throwError(progressResult.error, 'Loading student progress');
  throwError(assignmentsResult.error, 'Loading course assignments');
  throwError(submissionsResult.error, 'Loading student submissions');
  throwError(notificationsResult.error, 'Loading unread notifications');
  const totalLessons = courses.reduce((sum: number, course: Row) => sum + (course.modules || []).reduce((moduleSum: number, module: Row) => moduleSum + (module.lessons || []).length, 0), 0);
  const completedLessons = (progressResult.data || []).filter((row: Row) => row.completed).length;
  const submittedIds = new Set((submissionsResult.data || []).map((row: Row) => row.assignment_id));
  return {
    stats: { courses: courses.length, totalLessons, completedLessons, pendingAssignments: (assignmentsResult.data || []).filter((row: Row) => !submittedIds.has(row.id)).length, unreadNotifications: notificationsResult.count || 0 },
    courses: courses.map((course: Row) => mapRow('courses', course)),
  };
}

async function includeCourseCounts(courses: Row[]): Promise<Row[]> {
  const ids = courses.map((course: Row) => course.id);
  if (!ids.length) return [];
  const client = getSupabaseClient();
  const [enrollmentsResult, modulesResult] = await Promise.all([
    client.from('enrollments').select('course_id').in('course_id', ids),
    client.from('modules').select('course_id').in('course_id', ids),
  ]);
  throwError(enrollmentsResult.error, 'Loading course enrollment counts');
  throwError(modulesResult.error, 'Loading course module counts');
  const enrollmentCounts = new Map<string, number>(), moduleCounts = new Map<string, number>();
  (enrollmentsResult.data || []).forEach((row: Row) => enrollmentCounts.set(row.course_id, (enrollmentCounts.get(row.course_id) || 0) + 1));
  (modulesResult.data || []).forEach((row: Row) => moduleCounts.set(row.course_id, (moduleCounts.get(row.course_id) || 0) + 1));
  return courses.map((course: Row) => ({ ...course, _count: { enrollments: enrollmentCounts.get(course.id) || 0, modules: moduleCounts.get(course.id) || 0 } }));
}
async function listCourses(query: string, teacherId?: string, includeCounts = false, publishedOnly = false): Promise<Row> {
  const params = queryParams(query);
  const requestedPage = Number(params.get('page'));
  const requestedLimit = Number(params.get('limit'));
  const page = Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const limit = Number.isInteger(requestedLimit) && requestedLimit > 0 ? Math.min(requestedLimit, 200) : 12;
  const search = params.get('search')?.trim();
  const client = getSupabaseClient();
  let request = client.from('courses').select('*', { count: 'exact' }).order('created_at', { ascending: false });
  if (teacherId) request = request.eq('teacher_id', teacherId);
  if (publishedOnly) request = request.eq('is_published', true);
  if (search) request = request.ilike('title', `%${search}%`);
  const { data, error, count } = await request.range((page - 1) * limit, page * limit - 1);
  throwError(error, 'Loading courses');
  let courses = (data || []).map((row: Row) => mapRow('courses', row));
  if (includeCounts) courses = await includeCourseCounts(courses);
  const total = count || 0;
  return {
    courses,
    pagination: { total, page, limit, totalPages: Math.max(1, Math.ceil(total / limit)) },
  };
}

async function teacherCourses(query: string): Promise<Row> {
  const { user } = await currentUser();
  return listCourses(query, user.id, true);
}

async function courseQuizzes(courseId: string, moduleIds: string[] | null, includeDrafts: boolean): Promise<Row[]> {
  if (moduleIds && !moduleIds.length) return [];
  const client = getSupabaseClient();
  const columns = includeDrafts ? '*, questions(*)' : '*, questions(id)';
  let request = client.from('quizzes').select(columns);
  if (moduleIds) {
    request = request.eq('course_id', courseId).in('module_id', moduleIds);
  } else {
    request = request.eq('course_id', courseId).is('module_id', null);
  }
  if (!includeDrafts) request = request.eq('is_published', true).eq('status', 'PUBLISHED');
  const { data, error } = await request.order('created_at', { ascending: true });
  throwError(error, 'Loading course quizzes');
  return (data || []).map((row: Row) => mapCourseQuiz(row, includeDrafts));
}

async function courseAssignments(courseId: string, moduleIds: string[] | null, includeDrafts: boolean): Promise<Row[]> {
  if (moduleIds && !moduleIds.length) return [];
  const client = getSupabaseClient();
  let request = client.from('assignments').select('*');
  if (moduleIds) {
    request = request.eq('course_id', courseId).in('module_id', moduleIds);
  } else {
    request = request.eq('course_id', courseId).is('module_id', null);
  }
  if (!includeDrafts) request = request.eq('is_published', true);
  const { data, error } = await request.order('created_at', { ascending: true });
  throwError(error, 'Loading course assignments');
  return (data || []).map((row: Row) => mapRow('assignments', row));
}

async function courseModules(courseId: string, includeDrafts: boolean): Promise<Row[]> {
  const client = getSupabaseClient();
  let request = client.from('modules').select('*').eq('course_id', courseId).order('order');
  if (!includeDrafts) request = request.eq('is_published', true);
  const { data, error } = await request;
  throwError(error, 'Loading course modules');
  const modules = data || [];
  if (!modules.length) return [];

  const moduleIds = modules.map((module: Row) => module.id);
  let lessonRequest = client.from('lessons').select('*').in('module_id', moduleIds).order('order');
  if (!includeDrafts) lessonRequest = lessonRequest.eq('is_published', true);
  const [lessonsResult, quizzes, assignments] = await Promise.all([
    lessonRequest,
    courseQuizzes(courseId, moduleIds, includeDrafts),
    courseAssignments(courseId, moduleIds, includeDrafts),
  ]);
  throwError(lessonsResult.error, 'Loading course lessons');
  const lessons = lessonsResult.data || [];

  return modules.map((module: Row) => ({
    ...mapRow('modules', module),
    lessons: lessons.filter((lesson: Row) => lesson.module_id === module.id).map((lesson: Row) => mapRow('lessons', lesson)),
    quizzes: quizzes.filter((quiz: Row) => quiz.moduleId === module.id),
    assignments: assignments.filter((assignment: Row) => assignment.moduleId === module.id),
  }));
}

async function courseCurriculum(courseId: string, includeDrafts: boolean): Promise<Row> {
  const [modules, quizzes, assignments] = await Promise.all([
    courseModules(courseId, includeDrafts),
    courseQuizzes(courseId, null, includeDrafts),
    courseAssignments(courseId, null, includeDrafts),
  ]);
  return { modules, quizzes, assignments };
}
async function attendanceSummary(query: string): Promise<Row> {
  const rows = await listRows('attendance', query, ['course_id', 'user_id', 'date', 'status']);
  const summary: Row = { total: rows.length, present: 0, absent: 0, late: 0, excused: 0 };
  rows.forEach((r: Row) => { if (r.status in summary) summary[r.status]++; });
  return summary;
}
async function progressSummary(): Promise<Row[]> {
  const { client, user } = await currentUser();
  const { data, error } = await client.from('enrollments').select('course_id, course:courses(id,title,modules(id,lessons(id)))').eq('user_id', user.id);
  throwError(error, 'Loading course progress summary');
  const { data: progress, error: progressError } = await client.from('progress').select('lesson_id,completed').eq('user_id', user.id);
  throwError(progressError, 'Loading lesson progress');
  const completed = new Set((progress || []).filter((r: Row) => r.completed).map((r: Row) => r.lesson_id));
  return (data || []).map((entry: Row) => {
    const course = entry.course || {}, lessons = (course.modules || []).flatMap((m: Row) => m.lessons || []);
    const count = lessons.filter((lesson: Row) => completed.has(lesson.id)).length;
    return { courseId: course.id, courseTitle: course.title, totalLessons: lessons.length, completedLessons: count, percentage: lessons.length ? Math.round(count / lessons.length * 100) : 0 };
  });
}
async function courseProgressSummary(courseId: string): Promise<Row> {
  const client = getSupabaseClient();
  const { data, error } = await client.from('modules').select('id,title,lessons(id,title,order)').eq('course_id', courseId).order('order');
  throwError(error, 'Loading course lessons');
  const { user } = await currentUser();
  const lessons = (data || []).flatMap((m: Row) => (m.lessons || []).map((l: Row) => ({ ...l, moduleId: m.id, moduleTitle: m.title })));
  const ids = lessons.map((l: Row) => l.id);
  let progress: Row[] = [];
  if (ids.length) {
    const result = await client.from('progress').select('lesson_id,completed,completed_at').eq('user_id', user.id).in('lesson_id', ids);
    throwError(result.error, 'Loading course lesson progress'); progress = result.data || [];
  }
  const byLesson = new Map(progress.map(r => [r.lesson_id, r]));
  return { courseId, totalLessons: lessons.length, completedLessons: lessons.filter(l => byLesson.get(l.id)?.completed).length,
    lessons: lessons.map(l => ({ ...l, completed: Boolean(byLesson.get(l.id)?.completed), completedAt: byLesson.get(l.id)?.completed_at || null })) };
}
async function gradebook(courseId: string): Promise<Row> {
  const client = getSupabaseClient();
  const { data, error } = await client.from('grades').select('*').eq('course_id', courseId);
  throwError(error, 'Loading gradebook');
  const ids = Array.from(new Set((data || []).map((r: Row) => r.user_id)));
  const profilesResult = ids.length ? await client.from('public_profiles').select('*').in('id', ids) : { data: [], error: null };
  throwError(profilesResult.error, 'Loading gradebook student profiles');
  return { courseId, grades: (data || []).map((r: Row) => mapRow('grades', r)), students: (profilesResult.data || []).map((r: Row) => mapUser(r)) };
}
async function discussions(query: string): Promise<Row> {
  const client = getSupabaseClient();
  const { user } = await currentUser();
  let request = client.from('discussions').select('*, discussion_replies(*)').order('created_at', { ascending: false });
  const params = queryParams(query);
  const courseId = params.get('courseId'), id = params.get('id');
  if (courseId) request = request.eq('course_id', courseId);
  if (id) request = request.eq('id', id);
  const { data, error } = await request;
  throwError(error, 'Loading discussions');
  const records = data || [];
  const courseIds = Array.from(new Set(records.map((row: Row) => row.course_id)));
  const profileIds = Array.from(new Set([
    ...records.map((row: Row) => row.user_id),
    ...records.flatMap((row: Row) => (row.discussion_replies || []).map((reply: Row) => reply.user_id)),
  ]));
  const replyIds = records.flatMap((row: Row) => (row.discussion_replies || []).map((reply: Row) => reply.id));
  const [coursesResult, profilesResult] = await Promise.all([
    courseIds.length ? client.from('courses').select('id,title').in('id', courseIds) : { data: [], error: null },
    profileIds.length ? client.from('public_profiles').select('id,name,role,avatar,bio').in('id', profileIds) : { data: [], error: null },
  ]);
  throwError(coursesResult.error, 'Loading discussion course metadata');
  throwError(profilesResult.error, 'Loading discussion author metadata');
  const { data: likes, error: likesError } = replyIds.length
    ? await client.from('discussion_reply_likes').select('reply_id,user_id').in('reply_id', replyIds)
    : { data: [], error: null };
  throwError(likesError, 'Loading discussion reply likes');
  const courses = new Map((coursesResult.data || []).map((row: Row) => [row.id, row]));
  const profiles = new Map((profilesResult.data || []).map((row: Row) => [row.id, row]));
  const likesByReply = new Map<string, { count: number; likedByMe: boolean }>();
  (likes || []).forEach((like: Row) => {
    const state = likesByReply.get(like.reply_id) || { count: 0, likedByMe: false };
    state.count++;
    state.likedByMe ||= like.user_id === user.id;
    likesByReply.set(like.reply_id, state);
  });
  const threads = records.map((row: Row) => {
    const author = profiles.get(row.user_id) as Row | undefined;
    const course = courses.get(row.course_id) as Row | undefined;
    const replies = (row.discussion_replies || []).map((reply: Row) => {
      const replyAuthor = profiles.get(reply.user_id) as Row | undefined;
      const likeState = likesByReply.get(reply.id) || { count: 0, likedByMe: false };
      return {
        ...mapRow('discussion_replies', reply),
        author: { id: reply.user_id, name: replyAuthor?.name || '', role: replyAuthor?.role || 'STUDENT' },
        likes: likeState.count,
        likedByMe: likeState.likedByMe,
      };
    });
    const isAnswered = replies.length > 0;
    const status = row.is_locked ? 'locked' : isAnswered ? 'answered' : 'pending';
    return {
      ...mapRow('discussions', row), tag: String(row.category || 'GENERAL').toLowerCase(),
      status, isAnswered, isVisible: row.is_visible, isLocked: row.is_locked,
      author: { id: row.user_id, name: author?.name || '', role: author?.role || 'STUDENT' },
      course: course ? { id: course.id, title: course.title } : { id: row.course_id, title: '' },
      replies, replyCount: replies.length, views: 0,
    };
  });
  return { threads, summary: {
    total: threads.length, pending: threads.filter((thread: Row) => thread.status === 'pending').length,
    answered: threads.filter((thread: Row) => thread.status === 'answered').length,
    locked: threads.filter((thread: Row) => thread.status === 'locked').length,
    myThreads: threads.filter((thread: Row) => thread.author.id === user.id).length,
    totalReplies: threads.reduce((total: number, thread: Row) => total + thread.replyCount, 0),
  } };
}
async function discussionById(id: string): Promise<Discussion> {
  const result = await discussions(`?id=${encodeURIComponent(id)}`);
  const found = result.threads.find((thread: Row) => thread.id === id);
  if (!found) throw new Error('Discussion was not found or is not accessible.');
  return found as Discussion;
}

async function enrichEnrollmentRequests(rows: Row[]): Promise<EnrollmentRequest[]> {
  if (!rows.length) return [];
  const client = getSupabaseClient();
  const userIds = Array.from(new Set(rows
    .map(row => row.user_id ?? row.userId)
    .filter((id): id is string => typeof id === 'string' && id.length > 0)));
  const courseIds = Array.from(new Set(rows
    .map(row => row.course_id ?? row.courseId)
    .filter((id): id is string => typeof id === 'string' && id.length > 0)));
  const [profilesResult, coursesResult] = await Promise.all([
    userIds.length
      ? client.from('public_profiles').select('*').in('id', userIds)
      : { data: [], error: null },
    courseIds.length
      ? client.from('courses').select('id,title,thumbnail,teacher_id').in('id', courseIds)
      : { data: [], error: null },
  ]);
  throwError(profilesResult.error, 'Loading enrollment student metadata');
  throwError(coursesResult.error, 'Loading enrollment course metadata');
  const courses = coursesResult.data || [];
  const teacherIds = Array.from(new Set(courses.map((course: Row) => course.teacher_id).filter(Boolean)));
  const teachersResult = teacherIds.length
    ? await client.from('public_profiles').select('*').in('id', teacherIds)
    : { data: [], error: null };
  throwError(teachersResult.error, 'Loading course teacher metadata');
  const profiles = new Map((profilesResult.data || []).map((profile: Row) => [profile.id, profile]));
  const teachers = new Map((teachersResult.data || []).map((profile: Row) => [profile.id, profile]));
  const courseMap = new Map(courses.map((course: Row) => [course.id, course]));
  return rows.map(row => {
    const userId = row.user_id ?? row.userId;
    const courseId = row.course_id ?? row.courseId;
    const profile = profiles.get(userId) as Row | undefined;
    const course = courseMap.get(courseId) as Row | undefined;
    const teacher = course && teachers.get(course.teacher_id) as Row | undefined;
    return {
      ...mapRow('enrollment_requests', row),
      user: profile ? { id: profile.id, name: profile.name, email: '', avatar: profile.avatar ?? null } : undefined,
      course: course ? {
        id: course.id, title: course.title, thumbnail: course.thumbnail,
        teacher: teacher ? { id: teacher.id, name: teacher.name } : undefined,
      } : undefined,
    };
  });
}

async function enrollmentRequests(query: string): Promise<EnrollmentRequest[]> {
  const rows = await listRows('enrollment_requests', query, ['user_id', 'course_id', 'status']);
  return enrichEnrollmentRequests(rows as unknown as Row[]);
}
