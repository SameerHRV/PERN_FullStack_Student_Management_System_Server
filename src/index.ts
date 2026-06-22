import { db } from "./db";
import { users, students, courses, attendance, grades } from "./db/schema";
import { eq } from "drizzle-orm";

async function main() {
  try {
    console.log("Performing CRUD operations with Drizzle ORM...");

    // CREATE: Insert a new user
    const [newUser] = await db
      .insert(users)
      .values({
        name: "John Doe",
        email: "john.doe@example.com",
        password: "hashed_password_123",
        role: "student",
      })
      .returning();

    if (!newUser) {
      throw new Error("Failed to create user");
    }
    console.log("✅ CREATE: New user created:", newUser);

    // CREATE: Insert a new student
    const [newStudent] = await db
      .insert(students)
      .values({
        userId: newUser.id,
        enrollmentNumber: "EN2023001",
        firstName: "John",
        lastName: "Doe",
        dateOfBirth: new Date("2000-01-01"),
        address: "123 University Ave",
        phone: "1234567890",
      })
      .returning();

    if (!newStudent) {
      throw new Error("Failed to create student");
    }
    console.log("✅ CREATE: New student created:", newStudent);

    // CREATE: Insert a new course
    const [newCourse] = await db
      .insert(courses)
      .values({
        code: "CS101",
        name: "Introduction to Computer Science",
        description: "Basic computer science concepts",
        credits: 3,
      })
      .returning();

    if (!newCourse) {
      throw new Error("Failed to create course");
    }
    console.log("✅ CREATE: New course created:", newCourse);

    // CREATE: Insert attendance record
    const [newAttendance] = await db
      .insert(attendance)
      .values({
        studentId: newStudent.id,
        courseId: newCourse.id,
        date: new Date("2023-09-01"),
        status: "present",
      })
      .returning();

    if (!newAttendance) {
      throw new Error("Failed to create attendance record");
    }
    console.log("✅ CREATE: New attendance record created:", newAttendance);

    // READ: Fetch the student
    const foundStudent = await db
      .select()
      .from(students)
      .where(eq(students.id, newStudent.id))
      .limit(1);

    console.log("✅ READ: Found student:", foundStudent[0]);

    // UPDATE: Update student's phone number
    const [updatedStudent] = await db
      .update(students)
      .set({ phone: "9876543210" })
      .where(eq(students.id, newStudent.id))
      .returning();

    if (!updatedStudent) {
      throw new Error("Failed to update student");
    }
    console.log("✅ UPDATE: Student updated:", updatedStudent);

    // DELETE: Remove the student
    await db.delete(students).where(eq(students.id, newStudent.id));
    console.log("✅ DELETE: Student deleted.");

    console.log("\nCRUD operations completed successfully.");
  } catch (error) {
    console.error("❌ Error performing CRUD operations:", error);
    process.exit(1);
  }
}

main();
