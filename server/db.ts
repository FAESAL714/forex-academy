import { eq, and, desc, asc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  lessons,
  userLessonProgress,
  quizQuestions,
  tradingSimulations,
  performanceAnalytics,
  certificates,
  notifications,
  learningSchedules,
  resourcesLibrary,
  badges,
  userBadges,
  aiChatHistory,
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getUserById(userId: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============ LESSONS QUERIES ============

export async function getAllLessons() {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(lessons).orderBy(asc(lessons.orderIndex));
}

export async function getLessonsByLevel(level: string) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(lessons)
    .where(eq(lessons.level, level as any))
    .orderBy(asc(lessons.orderIndex));
}

export async function getLessonById(lessonId: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(lessons)
    .where(eq(lessons.id, lessonId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============ USER LESSON PROGRESS QUERIES ============

export async function getUserLessonProgress(userId: number, lessonId: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(userLessonProgress)
    .where(
      and(eq(userLessonProgress.userId, userId), eq(userLessonProgress.lessonId, lessonId))
    )
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getUserCompletedLessonsCount(userId: number) {
  const db = await getDb();
  if (!db) return 0;

  const result = await db
    .select()
    .from(userLessonProgress)
    .where(
      and(
        eq(userLessonProgress.userId, userId),
        eq(userLessonProgress.isCompleted, true)
      )
    );

  return result.length;
}

export async function upsertUserLessonProgress(
  userId: number,
  lessonId: number,
  data: Partial<typeof userLessonProgress.$inferInsert>
) {
  const db = await getDb();
  if (!db) return;

  const existing = await getUserLessonProgress(userId, lessonId);

  if (existing) {
    await db
      .update(userLessonProgress)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(userLessonProgress.id, existing.id));
  } else {
    await db.insert(userLessonProgress).values({
      userId,
      lessonId,
      ...data,
    } as any);
  }
}

// ============ QUIZ QUESTIONS QUERIES ============

export async function getQuizQuestionsByLesson(lessonId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(quizQuestions)
    .where(eq(quizQuestions.lessonId, lessonId))
    .orderBy(asc(quizQuestions.orderIndex));
}

// ============ TRADING SIMULATIONS QUERIES ============

export async function getUserTradingSimulations(userId: number, limit = 50) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(tradingSimulations)
    .where(eq(tradingSimulations.userId, userId))
    .orderBy(desc(tradingSimulations.createdAt))
    .limit(limit);
}

export async function getUserTradingStats(userId: number) {
  const db = await getDb();
  if (!db) return null;

  const trades = await db
    .select()
    .from(tradingSimulations)
    .where(eq(tradingSimulations.userId, userId));

  if (trades.length === 0) {
    return {
      totalTrades: 0,
      winningTrades: 0,
      losingTrades: 0,
      winRate: 0,
      totalProfit: 0,
      profitFactor: 0,
    };
  }

  const closedTrades = trades.filter((t) => t.status === "closed");
  const winningTrades = closedTrades.filter((t) => Number(t.profitLoss) > 0);
  const losingTrades = closedTrades.filter((t) => Number(t.profitLoss) < 0);

  const totalProfit = closedTrades.reduce((sum, t) => sum + Number(t.profitLoss), 0);
  const totalLoss = losingTrades.reduce((sum, t) => sum + Math.abs(Number(t.profitLoss)), 0);

  return {
    totalTrades: trades.length,
    winningTrades: winningTrades.length,
    losingTrades: losingTrades.length,
    winRate: closedTrades.length > 0 ? (winningTrades.length / closedTrades.length) * 100 : 0,
    totalProfit,
    profitFactor: totalLoss > 0 ? totalProfit / totalLoss : totalProfit > 0 ? 999 : 0,
  };
}

// ============ PERFORMANCE ANALYTICS QUERIES ============

export async function getUserPerformanceAnalytics(userId: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(performanceAnalytics)
    .where(eq(performanceAnalytics.userId, userId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function upsertPerformanceAnalytics(
  userId: number,
  data: Partial<typeof performanceAnalytics.$inferInsert>
) {
  const db = await getDb();
  if (!db) return;

  const existing = await getUserPerformanceAnalytics(userId);

  if (existing) {
    await db
      .update(performanceAnalytics)
      .set({
        ...data,
        lastUpdated: new Date(),
      })
      .where(eq(performanceAnalytics.userId, userId));
  } else {
    await db.insert(performanceAnalytics).values({
      userId,
      ...data,
    } as any);
  }
}

// ============ CERTIFICATES QUERIES ============

export async function getUserCertificates(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(certificates)
    .where(eq(certificates.userId, userId))
    .orderBy(desc(certificates.issuedDate));
}

export async function createCertificate(data: typeof certificates.$inferInsert) {
  const db = await getDb();
  if (!db) return;

  await db.insert(certificates).values(data);
}

// ============ NOTIFICATIONS QUERIES ============

export async function getUserNotifications(userId: number, limit = 20) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(notifications)
    .where(eq(notifications.userId, userId))
    .orderBy(desc(notifications.createdAt))
    .limit(limit);
}

export async function createNotification(data: typeof notifications.$inferInsert) {
  const db = await getDb();
  if (!db) return;

  await db.insert(notifications).values(data);
}

// ============ LEARNING SCHEDULES QUERIES ============

export async function getUserSchedules(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(learningSchedules)
    .where(eq(learningSchedules.userId, userId))
    .orderBy(asc(learningSchedules.createdAt));
}

// ============ RESOURCES LIBRARY QUERIES ============

export async function getResourcesByLesson(lessonId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(resourcesLibrary)
    .where(eq(resourcesLibrary.language, "ar"))
    .orderBy(asc(resourcesLibrary.difficulty));
}

// ============ BADGES QUERIES ============

export async function getUserBadges(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select({
      badge: badges,
      userBadge: userBadges,
    })
    .from(userBadges)
    .innerJoin(badges, eq(userBadges.badgeId, badges.id))
    .where(eq(userBadges.userId, userId))
    .orderBy(desc(userBadges.unlockedAt));
}

// ============ AI CHAT HISTORY QUERIES ============

export async function getUserChatHistory(userId: number, limit = 50) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(aiChatHistory)
    .where(eq(aiChatHistory.userId, userId))
    .orderBy(desc(aiChatHistory.createdAt))
    .limit(limit);
}

export async function saveChatMessage(data: typeof aiChatHistory.$inferInsert) {
  const db = await getDb();
  if (!db) return;

  await db.insert(aiChatHistory).values(data);
}
