CREATE TYPE "public"."account_status" AS ENUM('active', 'inactive', 'locked');--> statement-breakpoint
CREATE TYPE "public"."announcement_audience" AS ENUM('all_users', 'all_qaris', 'specific_qaris', 'all_students', 'specific_class', 'class_all_parents', 'class_specific_students');--> statement-breakpoint
CREATE TYPE "public"."announcement_priority" AS ENUM('fori', 'ahem', 'aam');--> statement-breakpoint
CREATE TYPE "public"."applicant_document_type" AS ENUM('birth_certificate', 'student_photo', 'guardian_cnic');--> statement-breakpoint
CREATE TYPE "public"."application_status" AS ENUM('pending', 'approved', 'rejected');--> statement-breakpoint
CREATE TYPE "public"."class_status" AS ENUM('active', 'inactive');--> statement-breakpoint
CREATE TYPE "public"."darja" AS ENUM('hifz', 'nazra');--> statement-breakpoint
CREATE TYPE "public"."gender" AS ENUM('male', 'female');--> statement-breakpoint
CREATE TYPE "public"."home_activity_status" AS ENUM('pending', 'submitted', 'namukammal');--> statement-breakpoint
CREATE TYPE "public"."otp_purpose" AS ENUM('login', 'password_reset');--> statement-breakpoint
CREATE TYPE "public"."qari_attendance_status" AS ENUM('present', 'absent');--> statement-breakpoint
CREATE TYPE "public"."qari_leave_status" AS ENUM('pending', 'approved', 'rejected', 'admin_action_expired');--> statement-breakpoint
CREATE TYPE "public"."qari_status" AS ENUM('active', 'suspend', 'inactive');--> statement-breakpoint
CREATE TYPE "public"."roznama_status" AS ENUM('draft', 'submitted');--> statement-breakpoint
CREATE TYPE "public"."student_attendance_status" AS ENUM('present', 'absent');--> statement-breakpoint
CREATE TYPE "public"."student_leave_status" AS ENUM('pending', 'qari_approved', 'qari_rejected', 'admin_approved', 'admin_rejected', 'qari_action_expired');--> statement-breakpoint
CREATE TYPE "public"."student_status" AS ENUM('provisioned', 'active', 'suspend', 'inactive');--> statement-breakpoint
CREATE TYPE "public"."transfer_status" AS ENUM('pending', 'completed');--> statement-breakpoint
CREATE TABLE "activity_log" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"occurred_at" timestamp with time zone DEFAULT now() NOT NULL,
	"event_type" varchar(80) NOT NULL,
	"actor_user_id" uuid,
	"actor_role" varchar(20) NOT NULL,
	"entity_type" varchar(50) NOT NULL,
	"entity_id" uuid,
	"description" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "admission_applications" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"applicant_id" uuid NOT NULL,
	"reference_code" varchar(20) NOT NULL,
	"status" "application_status" DEFAULT 'pending' NOT NULL,
	"submitted_at" timestamp with time zone DEFAULT now() NOT NULL,
	"reviewed_by" uuid,
	"reviewed_at" timestamp with time zone,
	"decision_note" text,
	"resulting_student_id" uuid
);
--> statement-breakpoint
CREATE TABLE "announcements" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"author_user_id" uuid NOT NULL,
	"priority" "announcement_priority" NOT NULL,
	"audience" "announcement_audience" NOT NULL,
	"target_class_id" uuid,
	"title" varchar(200),
	"content" text NOT NULL,
	"published_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "applicant_documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"applicant_id" uuid NOT NULL,
	"document_type" "applicant_document_type" NOT NULL,
	"file_url" varchar(500) NOT NULL,
	"file_name" varchar(200),
	"uploaded_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "applicants" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"student_name" varchar(160) NOT NULL,
	"father_name" varchar(160) NOT NULL,
	"mother_name" varchar(160) NOT NULL,
	"date_of_birth" date NOT NULL,
	"gender" "gender" NOT NULL,
	"nationality" varchar(80) NOT NULL,
	"darja" "darja" NOT NULL,
	"guardian_name" varchar(160) NOT NULL,
	"guardian_relation" varchar(60),
	"guardian_cnic" varchar(20),
	"primary_contact_phone" varchar(20) NOT NULL,
	"emergency_contact" varchar(20),
	"previous_school" varchar(200),
	"last_class" varchar(50),
	"current_address" text,
	"permanent_address" text,
	"city" varchar(100),
	"country" varchar(100),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "chat_messages" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"thread_id" uuid NOT NULL,
	"sender_user_id" uuid NOT NULL,
	"body" text NOT NULL,
	"sent_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "chat_threads" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"qari_user_id" uuid NOT NULL,
	"student_id" uuid NOT NULL,
	"initiated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"last_message_at" timestamp with time zone,
	"message_count" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "classes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(80) NOT NULL,
	"status" "class_status" DEFAULT 'active' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "guardians" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid,
	"full_name" varchar(160) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "guardianships" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"guardian_id" uuid NOT NULL,
	"student_id" uuid NOT NULL,
	"relation" varchar(60) NOT NULL,
	"is_primary" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "home_activities" (
	"roznama_report_id" uuid PRIMARY KEY NOT NULL,
	"arrival_time_text" varchar(120),
	"parent_remarks" text,
	"submitted_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "leave_decisions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"student_leave_request_id" uuid,
	"decided_by_role" varchar(20) NOT NULL,
	"decision" varchar(20) NOT NULL,
	"decided_by" uuid,
	"decided_at" timestamp with time zone DEFAULT now() NOT NULL,
	"remarks" text
);
--> statement-breakpoint
CREATE TABLE "otp_codes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"code_hash" varchar(255) NOT NULL,
	"purpose" varchar(50) NOT NULL,
	"attempt_count" integer DEFAULT 0 NOT NULL,
	"used_at" timestamp with time zone,
	"expires_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "qari_attendance" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"qari_user_id" uuid NOT NULL,
	"business_date" date NOT NULL,
	"status" "qari_attendance_status" NOT NULL,
	"marked_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "qari_profiles" (
	"user_id" uuid PRIMARY KEY NOT NULL,
	"enrollment_number" varchar(10) NOT NULL,
	"status" "qari_status" DEFAULT 'inactive' NOT NULL,
	"father_name" varchar(160) NOT NULL,
	"cnic" varchar(20) NOT NULL,
	"date_of_birth" date NOT NULL,
	"qari_gender" "gender" NOT NULL,
	"nationality" varchar(80) NOT NULL,
	"date_of_joining" date,
	"qualification" varchar(20),
	"contact_number" varchar(20),
	"current_address" text,
	"permanent_address" text,
	"monthly_salary" varchar(50)
);
--> statement-breakpoint
CREATE TABLE "roznama_manzils" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"roznama_report_id" uuid NOT NULL,
	"para_number" integer NOT NULL,
	"mistakes" integer DEFAULT 0 NOT NULL,
	"heard_by" varchar(20) NOT NULL,
	"sequence" integer DEFAULT 1 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "roznama_reports" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"student_id" uuid NOT NULL,
	"business_date" date NOT NULL,
	"status" "roznama_status" DEFAULT 'draft' NOT NULL,
	"student_darja" "darja" NOT NULL,
	"responsible_qari_user_id" uuid NOT NULL,
	"teacher_remarks" text,
	"home_activity_status" "home_activity_status" DEFAULT 'pending' NOT NULL,
	"submitted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "roznama_sabaq" (
	"roznama_report_id" uuid PRIMARY KEY NOT NULL,
	"from_surah_number" integer,
	"from_ayah" integer,
	"to_surah_number" integer,
	"to_ayah" integer,
	"sabqi_mistakes" integer,
	"sabaq_mistakes" integer
);
--> statement-breakpoint
CREATE TABLE "student_attendance" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"student_id" uuid NOT NULL,
	"business_date" date NOT NULL,
	"marked_status" "student_attendance_status" NOT NULL,
	"marked_by_qari_user_id" uuid NOT NULL,
	"class_id" uuid,
	"marked_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "student_leave_requests" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"student_id" uuid NOT NULL,
	"requested_start_date" date NOT NULL,
	"requested_end_date" date NOT NULL,
	"reason" text NOT NULL,
	"status" "student_leave_status" DEFAULT 'pending' NOT NULL,
	"class_id" uuid,
	"qari_user_id" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "student_transfers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"student_id" uuid NOT NULL,
	"from_class_id" uuid,
	"to_class_id" uuid,
	"transferred_by" uuid,
	"status" "transfer_status" DEFAULT 'pending' NOT NULL,
	"reason" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "students" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"roll_number" varchar(10) NOT NULL,
	"student_code" varchar(30) NOT NULL,
	"admission_year" integer NOT NULL,
	"full_name" varchar(160) NOT NULL,
	"father_name" varchar(160) NOT NULL,
	"mother_name" varchar(160) NOT NULL,
	"date_of_birth" date NOT NULL,
	"student_gender" "gender" NOT NULL,
	"nationality" varchar(80) NOT NULL,
	"student_darja" "darja" NOT NULL,
	"date_of_admission" date NOT NULL,
	"status" "student_status" DEFAULT 'provisioned' NOT NULL,
	"application_id" uuid,
	"permanent_qari_id" uuid,
	"class_id" uuid,
	"contact_number" varchar(20),
	"emergency_contact" varchar(20),
	"previous_school" varchar(200),
	"last_class" varchar(50),
	"current_address" text,
	"permanent_address" text,
	"city" varchar(100),
	"country" varchar(100),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "students_student_code_unique" UNIQUE("student_code")
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"full_name" varchar(160) NOT NULL,
	"status" "account_status" DEFAULT 'active' NOT NULL,
	"email" varchar(150),
	"password_hash" varchar(255) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "activity_log" ADD CONSTRAINT "activity_log_actor_user_id_users_id_fk" FOREIGN KEY ("actor_user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "admission_applications" ADD CONSTRAINT "admission_applications_applicant_id_applicants_id_fk" FOREIGN KEY ("applicant_id") REFERENCES "public"."applicants"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "admission_applications" ADD CONSTRAINT "admission_applications_reviewed_by_users_id_fk" FOREIGN KEY ("reviewed_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "announcements" ADD CONSTRAINT "announcements_author_user_id_users_id_fk" FOREIGN KEY ("author_user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "announcements" ADD CONSTRAINT "announcements_target_class_id_classes_id_fk" FOREIGN KEY ("target_class_id") REFERENCES "public"."classes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "applicant_documents" ADD CONSTRAINT "applicant_documents_applicant_id_applicants_id_fk" FOREIGN KEY ("applicant_id") REFERENCES "public"."applicants"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "chat_messages" ADD CONSTRAINT "chat_messages_thread_id_chat_threads_id_fk" FOREIGN KEY ("thread_id") REFERENCES "public"."chat_threads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "chat_messages" ADD CONSTRAINT "chat_messages_sender_user_id_users_id_fk" FOREIGN KEY ("sender_user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "chat_threads" ADD CONSTRAINT "chat_threads_qari_user_id_users_id_fk" FOREIGN KEY ("qari_user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "chat_threads" ADD CONSTRAINT "chat_threads_student_id_students_id_fk" FOREIGN KEY ("student_id") REFERENCES "public"."students"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "guardians" ADD CONSTRAINT "guardians_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "guardianships" ADD CONSTRAINT "guardianships_guardian_id_guardians_id_fk" FOREIGN KEY ("guardian_id") REFERENCES "public"."guardians"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "guardianships" ADD CONSTRAINT "guardianships_student_id_students_id_fk" FOREIGN KEY ("student_id") REFERENCES "public"."students"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "home_activities" ADD CONSTRAINT "home_activities_roznama_report_id_roznama_reports_id_fk" FOREIGN KEY ("roznama_report_id") REFERENCES "public"."roznama_reports"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "leave_decisions" ADD CONSTRAINT "leave_decisions_student_leave_request_id_student_leave_requests_id_fk" FOREIGN KEY ("student_leave_request_id") REFERENCES "public"."student_leave_requests"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "leave_decisions" ADD CONSTRAINT "leave_decisions_decided_by_users_id_fk" FOREIGN KEY ("decided_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "otp_codes" ADD CONSTRAINT "otp_codes_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "qari_attendance" ADD CONSTRAINT "qari_attendance_qari_user_id_users_id_fk" FOREIGN KEY ("qari_user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "qari_profiles" ADD CONSTRAINT "qari_profiles_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "roznama_manzils" ADD CONSTRAINT "roznama_manzils_roznama_report_id_roznama_reports_id_fk" FOREIGN KEY ("roznama_report_id") REFERENCES "public"."roznama_reports"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "roznama_reports" ADD CONSTRAINT "roznama_reports_student_id_students_id_fk" FOREIGN KEY ("student_id") REFERENCES "public"."students"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "roznama_reports" ADD CONSTRAINT "roznama_reports_responsible_qari_user_id_users_id_fk" FOREIGN KEY ("responsible_qari_user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "roznama_sabaq" ADD CONSTRAINT "roznama_sabaq_roznama_report_id_roznama_reports_id_fk" FOREIGN KEY ("roznama_report_id") REFERENCES "public"."roznama_reports"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "student_attendance" ADD CONSTRAINT "student_attendance_student_id_students_id_fk" FOREIGN KEY ("student_id") REFERENCES "public"."students"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "student_attendance" ADD CONSTRAINT "student_attendance_marked_by_qari_user_id_users_id_fk" FOREIGN KEY ("marked_by_qari_user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "student_attendance" ADD CONSTRAINT "student_attendance_class_id_classes_id_fk" FOREIGN KEY ("class_id") REFERENCES "public"."classes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "student_leave_requests" ADD CONSTRAINT "student_leave_requests_student_id_students_id_fk" FOREIGN KEY ("student_id") REFERENCES "public"."students"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "student_leave_requests" ADD CONSTRAINT "student_leave_requests_class_id_classes_id_fk" FOREIGN KEY ("class_id") REFERENCES "public"."classes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "student_leave_requests" ADD CONSTRAINT "student_leave_requests_qari_user_id_users_id_fk" FOREIGN KEY ("qari_user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "student_transfers" ADD CONSTRAINT "student_transfers_student_id_students_id_fk" FOREIGN KEY ("student_id") REFERENCES "public"."students"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "student_transfers" ADD CONSTRAINT "student_transfers_from_class_id_classes_id_fk" FOREIGN KEY ("from_class_id") REFERENCES "public"."classes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "student_transfers" ADD CONSTRAINT "student_transfers_to_class_id_classes_id_fk" FOREIGN KEY ("to_class_id") REFERENCES "public"."classes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "student_transfers" ADD CONSTRAINT "student_transfers_transferred_by_users_id_fk" FOREIGN KEY ("transferred_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "students" ADD CONSTRAINT "students_application_id_admission_applications_id_fk" FOREIGN KEY ("application_id") REFERENCES "public"."admission_applications"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "students" ADD CONSTRAINT "students_permanent_qari_id_users_id_fk" FOREIGN KEY ("permanent_qari_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "students" ADD CONSTRAINT "students_class_id_classes_id_fk" FOREIGN KEY ("class_id") REFERENCES "public"."classes"("id") ON DELETE no action ON UPDATE no action;