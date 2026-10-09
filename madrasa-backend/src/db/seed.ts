import { db } from "./client";   // Your Drizzle DB client instance
import {
  users, qariProfiles, classes, students, guardians, guardianships,
  studentAttendance, qariAttendance, studentLeaveRequests, announcements,
  activityLog, studentTransfers,
} from "./schema";               // Your Drizzle table schema
import { hashPassword } from "../core/security/hashing";

async function seed() {
  console.log("🌱 Seeding started...");
  const passwordHash = await hashPassword("admin123");

  // ── 1. CLASSES (7 total, matches "تمام جماعتیں" screenshot) ──
  const classData = [
    { name: "جماعت الف", status: "active" as const },
    { name: "جماعت ب", status: "inactive" as const },
    { name: "جماعت ج", status: "inactive" as const },
    { name: "جماعت ح", status: "active" as const },
    { name: "جماعت م", status: "active" as const },
    { name: "جماعت ن", status: "active" as const },
    { name: "جماعت و", status: "active" as const },
  ];
  const insertedClasses = await db.insert(classes).values(classData).returning();
  const [classAlf, classB, classJ, classH, classM, classN, classW] = insertedClasses;

  // ── 2. TEACHERS/QARIS (12 total, matches "تمام اساتذہ" screenshot) ──
  const teacherData = [
    { fullName: "قاری محمد اسماعیل", email: "ismail@madrasa.com", enrollmentNumber: "00001", status: "active" as const, fatherName: "محمد اسماعیل خان", cnic: "42101-2332567-2", dob: "1988-05-10", classId: classAlf.id, education: "حفظ القرآن" },
    { fullName: "قاری علی حسن", email: "alihasan@madrasa.com", enrollmentNumber: "00002", status: "active" as const, fatherName: "حسن محمود", cnic: "42101-2332568-2", dob: "1990-08-14", classId: classAlf.id, education: "درس نظامی" },
    { fullName: "قاری زین العابدین", email: "zain@madrasa.com", enrollmentNumber: "00003", status: "active" as const, fatherName: "عابد حسین", cnic: "42101-2332569-2", dob: "1992-11-20", classId: classB.id, education: "حفظ القرآن" },
    { fullName: "قاری نجم الحسن", email: "najm@madrasa.com", enrollmentNumber: "00004", status: "inactive" as const, fatherName: "نجم الدین", cnic: "42101-2332570-2", dob: "1985-03-02", classId: null, education: "درس نظامی" },
    { fullName: "قاری یوسف حسین", email: "yousuf@madrasa.com", enrollmentNumber: "00005", status: "inactive" as const, fatherName: "حسین احمد", cnic: "42101-2332571-2", dob: "1993-07-18", classId: null, education: "حفظ القرآن" },
    { fullName: "قاری اشرف قریشی", email: "ashraf@madrasa.com", enrollmentNumber: "00006", status: "suspend" as const, fatherName: "اشرف قریشی", cnic: "42101-2332572-2", dob: "1989-12-25", classId: null, education: "درس نظامی" },
    { fullName: "قاری سمیع اللہ", email: "samiullah@madrasa.com", enrollmentNumber: "00007", status: "suspend" as const, fatherName: "ثناء اللہ", cnic: "42101-2332573-2", dob: "1991-09-30", classId: null, education: "حفظ القرآن" },
    { fullName: "قاری بشیر احمد", email: "bashir@madrasa.com", enrollmentNumber: "00008", status: "active" as const, fatherName: "احمد رشید", cnic: "42101-2332574-2", dob: "1987-02-11", classId: classH.id, education: "حفظ القرآن" },
    { fullName: "قاری طارق جاوید", email: "tariq@madrasa.com", enrollmentNumber: "00009", status: "active" as const, fatherName: "جاوید اقبال", cnic: "42101-2332575-2", dob: "1990-06-05", classId: classM.id, education: "درس نظامی" },
    { fullName: "قاری فہیم", email: "faheem@madrasa.com", enrollmentNumber: "00010", status: "active" as const, fatherName: "عبدالحمید", cnic: "42101-2332576-2", dob: "1986-10-22", classId: classN.id, education: "حفظ القرآن" },
    { fullName: "قاری سلیم", email: "saleem@madrasa.com", enrollmentNumber: "00011", status: "active" as const, fatherName: "سلیم اللہ", cnic: "42101-2332577-2", dob: "1988-01-30", classId: classW.id, education: "درس نظامی" },
    { fullName: "قاری فیصل حیدر", email: "faisal@madrasa.com", enrollmentNumber: "00012", status: "active" as const, fatherName: "حیدر علی", cnic: "42101-2332578-2", dob: "1990-01-01", classId: classB.id, education: "حفظ القرآن" },
  ];

  const teacherUsers: Record<string, string> = {}; // fullName -> userId

  for (const t of teacherData) {
    const [u] = await db.insert(users).values({
      fullName: t.fullName, email: t.email, passwordHash,
    }).returning();

    await db.insert(qariProfiles).values({
      userId: u.id, enrollmentNumber: t.enrollmentNumber, status: t.status,
      fatherName: t.fatherName, cnic: t.cnic, dateOfBirth: t.dob,
      gender: "male", nationality: "پاکستانی", dateOfJoining: "2021-03-15",
      contactNumber: "03133256789", currentAddress: "کراچی",
      qualification: t.education,
    });

    teacherUsers[t.fullName] = u.id;
  }

  // ── 3. STUDENTS (14 total — spread across classes, statuses, darja) ──
  // NOTE: every "qari" value below has been verified against teacherData above.
  const studentData = [
    { roll: "00001", code: "FMS-2026-00002", name: "محمد عبداللہ", father: "محمد علی", mother: "زینب بیگم", dob: "2013-03-15", darja: "nazra" as const, status: "suspend" as const, classId: null, qari: null },
    { roll: "00002", code: "FMS-2026-00003", name: "محمد ذیشان قریشی", father: "محمد ذیشان قریشی", mother: "فاطمہ بیگم", dob: "2011-08-12", darja: "hifz" as const, status: "suspend" as const, classId: null, qari: null },
    { roll: "00003", code: "FMS-2026-00004", name: "احمد رضا قریشی", father: "احمد رضا قریشی", mother: "عائشہ خاتون", dob: "2012-05-05", darja: "hifz" as const, status: "active" as const, classId: classB.id, qari: "قاری فیصل حیدر" },
    { roll: "00004", code: "FMS-2026-00005", name: "علی عمران قریشی", father: "علی عمران قریشی", mother: "طاہرہ بیگم", dob: "2013-11-20", darja: "hifz" as const, status: "active" as const, classId: classB.id, qari: "قاری علی حسن" },
    { roll: "00005", code: "FMS-2026-00006", name: "سلمان قریشی", father: "سلمان قریشی", mother: "مریم بی بی", dob: "2014-02-14", darja: "nazra" as const, status: "provisioned" as const, classId: null, qari: null },
    { roll: "00006", code: "FMS-2026-00007", name: "عمر فرید قریشی", father: "عمر فرید قریشی", mother: "نادیہ خانم", dob: "2012-07-30", darja: "hifz" as const, status: "provisioned" as const, classId: null, qari: null },
    { roll: "00007", code: "FMS-2026-00008", name: "کاشف قریشی", father: "کاشف قریشی", mother: "حفصہ بیگم", dob: "2013-09-18", darja: "nazra" as const, status: "active" as const, classId: classB.id, qari: "قاری طارق جاوید" },
    { roll: "00008", code: "FMS-2026-00009", name: "شاہد قریشی", father: "شاہد قریشی", mother: "سلمیٰ پروین", dob: "2012-04-04", darja: "hifz" as const, status: "active" as const, classId: classB.id, qari: "قاری فیصل حیدر" },
    { roll: "00009", code: "FMS-2026-00010", name: "فرحان قریشی", father: "فرحان قریشی", mother: "شائستہ بیگم", dob: "2011-12-25", darja: "nazra" as const, status: "inactive" as const, classId: null, qari: null },
    { roll: "00010", code: "FMS-2026-00011", name: "حمزہ بن طارق", father: "طارق محمود", mother: "کلثوم بیگم", dob: "2012-03-09", darja: "hifz" as const, status: "active" as const, classId: classAlf.id, qari: "قاری محمد اسماعیل" },
    { roll: "00011", code: "FMS-2026-00012", name: "بلال احمد", father: "احمد حسن", mother: "نسرین اختر", dob: "2013-07-14", darja: "hifz" as const, status: "active" as const, classId: classAlf.id, qari: "قاری علی حسن" },
    { roll: "00012", code: "FMS-2026-00013", name: "عثمان غنی", father: "غنی الرحمٰن", mother: "رقیہ بیگم", dob: "2012-11-22", darja: "hifz" as const, status: "provisioned" as const, classId: classJ.id, qari: null },
    { roll: "00013", code: "FMS-2026-00014", name: "علی حیدر", father: "حیدر علی", mother: "زینب خاتون", dob: "2012-06-10", darja: "nazra" as const, status: "active" as const, classId: classB.id, qari: "قاری زین العابدین" },
    { roll: "00014", code: "FMS-2026-00015", name: "فہد احمد", father: "احمد رشید", mother: "عائشہ بیگم", dob: "2013-01-15", darja: "nazra" as const, status: "active" as const, classId: classB.id, qari: "قاری زین العابدین" },
  ];

  // ── VALIDATION: catch any typo'd qari reference BEFORE inserting anything ──
  for (const s of studentData) {
    if (s.qari && !teacherUsers[s.qari]) {
      throw new Error(`❌ Student "${s.name}" references unknown qari "${s.qari}" — check spelling against teacherData.`);
    }
  }

  const insertedStudents: Record<string, string> = {}; // name -> studentId

  for (const s of studentData) {
    const [row] = await db.insert(students).values({
      rollNumber: s.roll, studentCode: s.code, admissionYear: 2026,
      fullName: s.name, fatherName: s.father, motherName: s.mother,
      dateOfBirth: s.dob, gender: "male", nationality: "پاکستانی",
      darja: s.darja, dateOfAdmission: "2024-01-10", status: s.status,
      classId: s.classId, permanentQariId: s.qari ? teacherUsers[s.qari] : null,
      contactNumber: "03133256789", emergencyContact: "03211234567",
      previousSchool: "گورنمنٹ ہائی اسکول کراچی", lastClass: "پنجم",
      currentAddress: "کراچی", city: "کراچی", country: "پاکستان",
    }).returning();

    const [g] = await db.insert(guardians).values({ fullName: s.father }).returning();
    await db.insert(guardianships).values({ guardianId: g.id, studentId: row.id, relation: "والد", isPrimary: true });

    insertedStudents[s.name] = row.id;
  }

  // ── 4. ATTENDANCE — today's records for both students & teachers (drives Progress page) ──
  const today = new Date().toISOString().split("T")[0];
  const attendancePattern = [true, true, true, false, true, false, true, true, false, true, true, false, true, true];

  let i = 0;
  for (const [name, id] of Object.entries(insertedStudents)) {
    const student = studentData.find((s) => s.name === name)!;
    if (student.qari) {
      await db.insert(studentAttendance).values({
        studentId: id, businessDate: today,
        markedStatus: attendancePattern[i % attendancePattern.length] ? "present" : "absent",
        markedByQariUserId: teacherUsers[student.qari],
        classId: student.classId!,
      });
    }
    i++;
  }

  i = 0;
  for (const t of teacherData.filter((t) => t.status === "active")) {
    await db.insert(qariAttendance).values({
      qariUserId: teacherUsers[t.fullName],
      businessDate: today,
      status: attendancePattern[i % attendancePattern.length] ? "present" : "absent",
      markedAt: new Date(),
    });
    i++;
  }

  // ── 5. LEAVE REQUESTS ──
  await db.insert(studentLeaveRequests).values([
    {
      studentId: insertedStudents["عثمان غنی"], requestedStartDate: today, requestedEndDate: today,
      reason: "شدید بخار اور نزلہ کی وجہ سے مدرسہ حاضر ہونے سے قاصر ہوں۔ برائے مہربانی تین دن کی رخصت عنایت فرمائیں۔",
      status: "pending", classId: classJ.id, qariUserId: teacherUsers["قاری محمد اسماعیل"],
    },
    {
      studentId: insertedStudents["احمد رضا قریشی"], requestedStartDate: today, requestedEndDate: today,
      reason: "خاندانی تقریب میں شرکت کے لیے آبائی گاؤں جانا ضروری ہے۔ ۲ دن کی رخصت درکار ہے۔",
      status: "pending", classId: classB.id, qariUserId: teacherUsers["قاری فیصل حیدر"],
    },
  ]);

  // ── 6. ANNOUNCEMENTS ──
  await db.insert(announcements).values([
    {
      authorUserId: teacherUsers["قاری محمد اسماعیل"], priority: "aam", audience: "all_users",
      title: "چھٹی کا اعلان",
      content: "کل بروز جمعہ مدرسہ میں چھٹی ہوگی۔ تمام جماعتیں پیر کے روز معمول کے مطابق شروع ہوں گی۔",
    },
    {
      authorUserId: teacherUsers["قاری محمد اسماعیل"], priority: "fori", audience: "all_users",
      title: "چھٹی کا اعلان",
      content: "شدید بارش کے باعث آج مدرسہ بند رہے گا۔",
    },
  ]);

  // ── 7. STUDENT TRANSFERS (matches "طلبہ کی منتقلی" screenshot) ──
  await db.insert(studentTransfers).values([
    { studentId: insertedStudents["فہد احمد"], fromClassId: classB.id, toClassId: classAlf.id, status: "pending", reason: "والدین کی درخواست پر" },
    { studentId: insertedStudents["علی حیدر"], fromClassId: classJ.id, toClassId: classH.id, status: "completed" },
  ]);

  // ── 8. ACTIVITY LOG ──
  await db.insert(activityLog).values([
    { eventType: "student_leave_submitted", actorRole: "qari", entityType: "student_leave_request", description: "قاری زبیر احمد کی حاضری رپورٹ تاخیر کا شکار ہے۔" },
    { eventType: "user_login", actorRole: "qari", entityType: "user", description: "قاری محمد اسلم نے سسٹم میں لاگ ان کیا۔" },
    { eventType: "roznama_bulk_submitted", actorRole: "qari", entityType: "roznama_report", description: "قاری عبداللہ نے جماعت ب کی رپورٹ جمع کرادی۔" },
    { eventType: "students_temporarily_reassigned", actorRole: "admin", entityType: "student", description: "مولانا احمد نے قاری احمد رضا کے ۲۰ طلبہ واپس ان کو منتقل کیے۔" },
    { eventType: "admission_application_submitted", actorRole: "admin", entityType: "admission_application", description: "نئے طالب علم عمر فاروق کا داخلہ مکمل ہوا۔" },
    { eventType: "student_leave_rejected_by_admin", actorRole: "admin", entityType: "student_leave_request", description: "مولانا احمد نے علی اکبر کی رخصت کی درخواست مسترد کی۔" },
  ]);

  console.log("✅ Seed complete — 7 classes, 12 teachers, 14 students, attendance, leave requests, announcements, transfers, activity log inserted.");
  process.exit(0);
}

seed().catch((e) => {
  console.error("❌ Seed failed:", e);
  process.exit(1);
});