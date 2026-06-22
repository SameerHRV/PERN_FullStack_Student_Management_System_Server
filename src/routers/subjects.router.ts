import { and, desc, eq, getTableColumns, ilike, or, sql } from "drizzle-orm";
import express, { Request, Response, Router } from "express";
import { db } from "../db/index.js";
import { departments, subjects } from "../db/schema/index.js";

const router: Router = express.Router();

// Get all subjects with optional search, filter, and pagination
router.get("/", async (req: Request, res: Response) => {
  try {
    const { search, department, page = 1, limit = 10 } = req.query;

    const currentPage = Math.max(1, +page);
    const limitPerPage = Math.max(1, +limit);

    const offset = (currentPage - 1) * limitPerPage;

    const filerConditions = [];

    if (search) {
      filerConditions.push(
        or(
          ilike(subjects.name, `%${search}`),
          ilike(subjects.code, `%${search}`),
        ),
      );
    }

    if (department) {
      filerConditions.push(ilike(departments.name, `%${department}`));
    }

    const whereClause =
      filerConditions.length > 0 ? and(...filerConditions) : undefined;

    const countResult = await db
      .select({ count: sql<number>`count(*)` })
      .from(subjects)
      .leftJoin(departments, eq(subjects.departmentId, departments.id))
      .where(whereClause);
    const totalCount = countResult[0]?.count ?? 0;

    const subjectsList = await db
      .select({
        ...getTableColumns(subjects),
        department: { ...getTableColumns(departments) },
      })
      .from(subjects)
      .leftJoin(departments, eq(subjects.departmentId, departments.id))
      .where(whereClause)
      .orderBy(desc(subjects.createdAt))
      .limit(limitPerPage)
      .offset(offset);

    res.json({
      data: subjectsList,
      pagination: {
        page: currentPage,
        limit: limitPerPage,
        total: totalCount,
        totalPages: Math.ceil(totalCount / limitPerPage),
      },
    });
  } catch (error: unknown) {
    console.error("Error fetching subjects:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
