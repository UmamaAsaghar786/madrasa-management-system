import { pgTable, uuid, varchar, text, integer, boolean, timestamp, date, numeric, pgEnum } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { sql } from "drizzle-orm";

// ── Enums (from real schema) ──────────────────────────
export const genderEnum = pgEnum("gender", ["male", "female"]);
export const darjaEnum = pgEnum("darja", ["hifz", "nazra"]);
export const accountStatusEnum = pgEnum("account_status", ["active", "inactive", "locked"]);
export const studentStatusEnum = pgEnum("student_status", ["provisioned", "active", "suspend", "inactive"]);
export const qariStatusEnum = pgEnum("qari_status", ["active", "suspend", "inactive"]);
export const classStatusEnum = pgEnum("class_status", ["active", "inactive"]);
export const applicationStatusEnum = pgEnum("application_status", ["pending", "approved", "rejected"]);
export const studentLeaveStatusEnum = pgEnum("student_leave_status", [
  "pending", "qari_approved", "qari_rejected", "admin_approved", "admin_rejected", "qari_action_expired",
]);
export const qariLeaveStatusEnum = pgEnum("qari_leave_status", ["pending", "approved", "rejected", "admin_action_expired"]);
export const announcementPriorityEnum = pgEnum("announcement_priority", ["fori", "ahem", "aam"]); // urgent, important, general
export const announcementAudienceEnum = pgEnum("announcement_audience", [
  "all_users", "all_qaris", "specific_qaris", "all_students", "specific_class", "class_all_parents", "class_specific_students",
]);
export const studentAttendanceStatusEnum = pgEnum("student_attendance_status", ["present", "absent"]);
export const homeActivityStatusEnum = pgEnum("home_activity_status", ["pending", "submitted", "namukammal"]);
export const roznamaStatusEnum = pgEnum("roznama_status", ["draft", "submitted"]);
export const transferStatusEnum = pgEnum("transfer_status", ["pending", "completed"]);

// ── Users (auth root — admins & qaris both live here) ──
export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  fullName: varchar("full_name", { length: 160 }).notNull(),
  status: accountStatusEnum("status").default("active").notNull(),
  email: varchar("email", { length: 150 }).unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

// ── Qari profile (extends users — matches real qari_profiles table) ──
export const qariProfiles = pgTable("qari_profiles", {
  userId: uuid("user_id").primaryKey().references(() => users.id),
  enrollmentNumber: varchar("enrollment_number", { length: 10 }).notNull(),
  status: qariStatusEnum("status").default("inactive").notNull(),
  fatherName: varchar("father_name", { length: 160 }).notNull(),
  cnic: varchar("cnic", { length: 20 }).notNull(),
  dateOfBirth: date("date_of_birth").notNull(),
  gender: genderEnum("qari_gender").notNull(),
  nationality: varchar("nationality", { length: 80 }).notNull(),
  dateOfJoining: date("date_of_joining"),
  qualification: varchar("qualification", { length: 20 }),
  contactNumber: varchar("contact_number", { length: 20 }),
  currentAddress: text("current_address"),
  permanentAddress: text("permanent_address"),
  monthlySalary: varchar("monthly_salary", { length: 50 }),
});

// ── Classes ──
export const classes = pgTable("classes", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 80 }).notNull(),
  status: classStatusEnum("status").default("active").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

// // ── Applicants + Admission Applications ──
// export const applicants = pgTable("applicants", {
//   id: uuid("id").defaultRandom().primaryKey(),
//   studentName: varchar("student_name", { length: 160 }).notNull(),
//   dateOfBirth: date("date_of_birth").notNull(),
//   guardianName: varchar("guardian_name", { length: 160 }).notNull(),
//   guardianCnic: varchar("guardian_cnic", { length: 20 }),
//   primaryContactPhone: varchar("primary_contact_phone", { length: 20 }).notNull(),
// });

// export const admissionApplications = pgTable("admission_applications", {
//   id: uuid("id").defaultRandom().primaryKey(),
//   applicantId: uuid("applicant_id").notNull().references(() => applicants.id),
//   referenceCode: varchar("reference_code", { length: 20 }).notNull(),
//   status: applicationStatusEnum("status").default("pending").notNull(),
//   submittedAt: timestamp("submitted_at", { withTimezone: true }).defaultNow().notNull(),
//   reviewedBy: uuid("reviewed_by").references(() => users.id),
//   reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
//   decisionNote: text("decision_note"),
//   resultingStudentId: uuid("resulting_student_id"),
// });
// ── Applicants + Admission Applications ──
export const applicantDocumentTypeEnum = pgEnum("applicant_document_type", [
  "birth_certificate", "student_photo", "guardian_cnic",
]);

export const applicants = pgTable("applicants", {
  id: uuid("id").defaultRandom().primaryKey(),
  studentName: varchar("student_name", { length: 160 }).notNull(),
  fatherName: varchar("father_name", { length: 160 }).notNull(),
  motherName: varchar("mother_name", { length: 160 }).notNull(),
  dateOfBirth: date("date_of_birth").notNull(),
  gender: genderEnum("gender").notNull(),
  nationality: varchar("nationality", { length: 80 }).notNull(),
  darja: darjaEnum("darja").notNull(),
  guardianName: varchar("guardian_name", { length: 160 }).notNull(),
  guardianRelation: varchar("guardian_relation", { length: 60 }),
  guardianCnic: varchar("guardian_cnic", { length: 20 }),
  primaryContactPhone: varchar("primary_contact_phone", { length: 20 }).notNull(),
  emergencyContact: varchar("emergency_contact", { length: 20 }),
  previousSchool: varchar("previous_school", { length: 200 }),
  lastClass: varchar("last_class", { length: 50 }),
  currentAddress: text("current_address"),
  permanentAddress: text("permanent_address"),
  city: varchar("city", { length: 100 }),
  country: varchar("country", { length: 100 }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

// DETAIL table — an applicant can have multiple uploaded documents (1:N)
export const applicantDocuments = pgTable("applicant_documents", {
  id: uuid("id").defaultRandom().primaryKey(),
  applicantId: uuid("applicant_id").notNull().references(() => applicants.id),
  documentType: applicantDocumentTypeEnum("document_type").notNull(),
  fileUrl: varchar("file_url", { length: 500 }).notNull(),
  fileName: varchar("file_name", { length: 200 }),
  uploadedAt: timestamp("uploaded_at", { withTimezone: true }).defaultNow().notNull(),
});

export const admissionApplications = pgTable("admission_applications", {
  id: uuid("id").defaultRandom().primaryKey(),
  applicantId: uuid("applicant_id").notNull().references(() => applicants.id),
  referenceCode: varchar("reference_code", { length: 20 }).notNull(),
  status: applicationStatusEnum("status").default("pending").notNull(),
  submittedAt: timestamp("submitted_at", { withTimezone: true }).defaultNow().notNull(),
  reviewedBy: uuid("reviewed_by").references(() => users.id),
  reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
  decisionNote: text("decision_note"),
  resultingStudentId: uuid("resulting_student_id"),
});

// ── Students ──
export const students = pgTable("students", {
  id: uuid("id").defaultRandom().primaryKey(),
  rollNumber: varchar("roll_number", { length: 10 }).notNull(),
  studentCode: varchar("student_code", { length: 30 }).notNull().unique(), // FMS-YYYY-NNNNN
  admissionYear: integer("admission_year").notNull(),
  fullName: varchar("full_name", { length: 160 }).notNull(),
  fatherName: varchar("father_name", { length: 160 }).notNull(),
  motherName: varchar("mother_name", { length: 160 }).notNull(),
  dateOfBirth: date("date_of_birth").notNull(),
  gender: genderEnum("student_gender").notNull(),
  nationality: varchar("nationality", { length: 80 }).notNull(),
  darja: darjaEnum("student_darja").notNull(), // hifz | nazra
  dateOfAdmission: date("date_of_admission").notNull(),
  status: studentStatusEnum("status").default("provisioned").notNull(),
  applicationId: uuid("application_id").references(() => admissionApplications.id),
  permanentQariId: uuid("permanent_qari_id").references(() => users.id),
  classId: uuid("class_id").references(() => classes.id),
  contactNumber: varchar("contact_number", { length: 20 }),
  emergencyContact: varchar("emergency_contact", { length: 20 }),
  previousSchool: varchar("previous_school", { length: 200 }),
  lastClass: varchar("last_class", { length: 50 }),
  currentAddress: text("current_address"),
  permanentAddress: text("permanent_address"),
  city: varchar("city", { length: 100 }),
  country: varchar("country", { length: 100 }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

// ── Guardians + Guardianships (real many-to-many pattern) ──
export const guardians = pgTable("guardians", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id),
  fullName: varchar("full_name", { length: 160 }).notNull(),
});

export const guardianships = pgTable("guardianships", {
  id: uuid("id").defaultRandom().primaryKey(),
  guardianId: uuid("guardian_id").notNull().references(() => guardians.id),
  studentId: uuid("student_id").notNull().references(() => students.id),
  relation: varchar("relation", { length: 60 }).notNull(), // والد, والدہ, etc.
  isPrimary: boolean("is_primary").default(true).notNull(),
});

// ── Attendance ──
export const studentAttendance = pgTable("student_attendance", {
  id: uuid("id").defaultRandom().primaryKey(),
  studentId: uuid("student_id").notNull().references(() => students.id),
  businessDate: date("business_date").notNull(),
  markedStatus: studentAttendanceStatusEnum("marked_status").notNull(),
  markedByQariUserId: uuid("marked_by_qari_user_id").notNull().references(() => users.id),
  classId: uuid("class_id").references(() => classes.id),
  markedAt: timestamp("marked_at", { withTimezone: true }).defaultNow().notNull(),
});

export const qariAttendanceStatusEnum = pgEnum("qari_attendance_status", ["present", "absent"]);
export const qariAttendance = pgTable("qari_attendance", {
  id: uuid("id").defaultRandom().primaryKey(),
  qariUserId: uuid("qari_user_id").notNull().references(() => users.id),
  businessDate: date("business_date").notNull(),
  status: qariAttendanceStatusEnum("status").notNull(),
  markedAt: timestamp("marked_at", { withTimezone: true }),
});

// ── Leave Requests ──
export const studentLeaveRequests = pgTable("student_leave_requests", {
  id: uuid("id").defaultRandom().primaryKey(),
  studentId: uuid("student_id").notNull().references(() => students.id),
  requestedStartDate: date("requested_start_date").notNull(),
  requestedEndDate: date("requested_end_date").notNull(),
  reason: text("reason").notNull(),
  status: studentLeaveStatusEnum("status").default("pending").notNull(),
  classId: uuid("class_id").references(() => classes.id),
  qariUserId: uuid("qari_user_id").notNull().references(() => users.id),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const leaveDecisions = pgTable("leave_decisions", {
  id: uuid("id").defaultRandom().primaryKey(),
  studentLeaveRequestId: uuid("student_leave_request_id").references(() => studentLeaveRequests.id),
  decidedByRole: varchar("decided_by_role", { length: 20 }).notNull(), // qari | admin
  decision: varchar("decision", { length: 20 }).notNull(), // approved | rejected
  decidedBy: uuid("decided_by").references(() => users.id),
  decidedAt: timestamp("decided_at", { withTimezone: true }).defaultNow().notNull(),
  remarks: text("remarks"),
});

// ── Announcements ──
export const announcements = pgTable("announcements", {
  id: uuid("id").defaultRandom().primaryKey(),
  authorUserId: uuid("author_user_id").notNull().references(() => users.id),
  priority: announcementPriorityEnum("priority").notNull(), // fori(urgent)|ahem(important)|aam(general)
  audience: announcementAudienceEnum("audience").notNull(),
  targetClassId: uuid("target_class_id").references(() => classes.id),
  title: varchar("title", { length: 200 }),
  content: text("content").notNull(),
  publishedAt: timestamp("published_at", { withTimezone: true }).defaultNow().notNull(),
});

// ── Chat (Conversation Monitoring) ──
export const chatThreads = pgTable("chat_threads", {
  id: uuid("id").defaultRandom().primaryKey(),
  qariUserId: uuid("qari_user_id").notNull().references(() => users.id),
  studentId: uuid("student_id").notNull().references(() => students.id),
  initiatedAt: timestamp("initiated_at", { withTimezone: true }).defaultNow().notNull(),
  lastMessageAt: timestamp("last_message_at", { withTimezone: true }),
  messageCount: integer("message_count").default(0).notNull(),
});

export const chatMessages = pgTable("chat_messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  threadId: uuid("thread_id").notNull().references(() => chatThreads.id),
  senderUserId: uuid("sender_user_id").notNull().references(() => users.id),
  body: text("body").notNull(),
  sentAt: timestamp("sent_at", { withTimezone: true }).defaultNow().notNull(),
});

// ── Daily Report (Roznama) ──
export const roznamaReports = pgTable("roznama_reports", {
  id: uuid("id").defaultRandom().primaryKey(),
  studentId: uuid("student_id").notNull().references(() => students.id),
  businessDate: date("business_date").notNull(),
  status: roznamaStatusEnum("status").default("draft").notNull(),
  studentDarja: darjaEnum("student_darja").notNull(),
  responsibleQariUserId: uuid("responsible_qari_user_id").notNull().references(() => users.id),
  teacherRemarks: text("teacher_remarks"),
  homeActivityStatus: homeActivityStatusEnum("home_activity_status").default("pending").notNull(),
  submittedAt: timestamp("submitted_at", { withTimezone: true }),
});

export const roznamaSabaq = pgTable("roznama_sabaq", {
  roznamaReportId: uuid("roznama_report_id").primaryKey().references(() => roznamaReports.id),
  fromSurahNumber: integer("from_surah_number"),
  fromAyah: integer("from_ayah"),
  toSurahNumber: integer("to_surah_number"),
  toAyah: integer("to_ayah"),
  sabqiMistakes: integer("sabqi_mistakes"), // سبقی غلطیاں
  sabaqMistakes: integer("sabaq_mistakes"),
});

export const roznamaManzils = pgTable("roznama_manzils", {
  id: uuid("id").defaultRandom().primaryKey(),
  roznamaReportId: uuid("roznama_report_id").notNull().references(() => roznamaReports.id),
  paraNumber: integer("para_number").notNull(),
  mistakes: integer("mistakes").default(0).notNull(),
  heardBy: varchar("heard_by", { length: 20 }).notNull(), // qari | student
  sequence: integer("sequence").default(1).notNull(),
});

export const homeActivities = pgTable("home_activities", {
  roznamaReportId: uuid("roznama_report_id").primaryKey().references(() => roznamaReports.id),
  arrivalTimeText: varchar("arrival_time_text", { length: 120 }),
  parentRemarks: text("parent_remarks"),
  submittedAt: timestamp("submitted_at", { withTimezone: true }).defaultNow().notNull(),
});

// ── Activity Log ──
export const activityLog = pgTable("activity_log", {
  id: uuid("id").defaultRandom().primaryKey(),
  occurredAt: timestamp("occurred_at", { withTimezone: true }).defaultNow().notNull(),
  eventType: varchar("event_type", { length: 80 }).notNull(),
  actorUserId: uuid("actor_user_id").references(() => users.id),
  actorRole: varchar("actor_role", { length: 20 }).notNull(),
  entityType: varchar("entity_type", { length: 50 }).notNull(),
  entityId: uuid("entity_id"),
  description: text("description").notNull(),
});

// ── Student Transfers ──
export const studentTransfers = pgTable("student_transfers", {
  id: uuid("id").defaultRandom().primaryKey(),
  studentId: uuid("student_id").notNull().references(() => students.id),
  fromClassId: uuid("from_class_id").references(() => classes.id),
  toClassId: uuid("to_class_id").references(() => classes.id),
  transferredBy: uuid("transferred_by").references(() => users.id),
  status: transferStatusEnum("status").default("pending").notNull(),
  reason: text("reason"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

// ── OTP Verification ──
export const otpPurposeEnum = pgEnum("otp_purpose", ["login", "password_reset"]);

export const otpCodes = pgTable("otp_codes", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  codeHash: varchar("code_hash", { length: 255 }).notNull(), // never store the raw code
  purpose: varchar("purpose", { length: 50 }).notNull(),
  attemptCount: integer("attempt_count").default(0).notNull(),
  usedAt: timestamp("used_at", { withTimezone: true }),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

// ── Relations ──
export const studentsRelations = relations(students, ({ one, many }) => ({
  class: one(classes, { fields: [students.classId], references: [classes.id] }),
  permanentQari: one(users, { fields: [students.permanentQariId], references: [users.id] }),
  leaveRequests: many(studentLeaveRequests),
  attendance: many(studentAttendance),
}));

export const classesRelations = relations(classes, ({ many }) => ({
  students: many(students),
}));

export const usersRelations = relations(users, ({ one }) => ({
  qariProfile: one(qariProfiles, { fields: [users.id], references: [qariProfiles.userId] }),
}));