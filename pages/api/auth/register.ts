  import { PrismaClient, UserRole } from "@prisma/client";
  import bcrypt from "bcryptjs";
  import { NextApiRequest, NextApiResponse } from "next";

  const prisma = new PrismaClient();

  interface RegisterRequestBody {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role: string;
    department?: string;
  }

  interface ApiResponse<T = any> {
    message?: string;
    success?: boolean;
    user?: T;
    error?: unknown;
  }

  export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse<ApiResponse>
  ) {
    if (req.method !== "POST") {
      return res.status(405).json({ message: "Method not allowed" });
    }

    const { firstName, lastName, email, password, role, department } = req.body as RegisterRequestBody;

    if (!firstName || !lastName || !email || !password || !role) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    try {
      // Check if user exists
      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser) {
        return res.status(400).json({ message: "Email already exists" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Ensure department exists or create it
      let departmentRecord = null;
      if (department) {
        departmentRecord = await prisma.department.upsert({
          where: { name: department },
          update: {},
          create: { name: department },
        });
      }

      // Create base user
      const user = await prisma.user.create({
        data: {
          firstName,
          lastName,
          email,
          password: hashedPassword,
          role: role.toUpperCase() as UserRole,
          departmentId: departmentRecord ? departmentRecord.id : null,
        },
      });

      // Create role-specific profile
      if (role.toUpperCase() === "STUDENT") {
        await prisma.studentProfile.create({
          data: {
            studentId: user.id,
            yearOfStudy: 1,
          },
        });
      }

      if (role.toUpperCase() === "LECTURER") {
        await prisma.lecturerProfile.create({
          data: {
            lecturerId: user.id,
            staffId: `STAFF-${Date.now()}`,
            office: null,
          },
        });
      }

      return res.status(201).json({ success: true, user });
    } catch (error) {
      console.error("Registration error:", error);
      return res.status(500).json({ 
        message: "Server error",
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  }