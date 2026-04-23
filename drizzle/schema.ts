import {
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
  decimal,
  boolean,
  json,
  datetime,
  float,
  tinyint,
} from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  
  // Trading Academy specific fields
  currentLevel: mysqlEnum("currentLevel", ["beginner", "intermediate", "advanced", "institutional"]).default("beginner"),
  totalProgressPercentage: decimal("totalProgressPercentage", { precision: 5, scale: 2 }).default("0"),
  accountBalance: decimal("accountBalance", { precision: 15, scale: 2 }).default("10000"), // Virtual trading balance
  totalTradingProfit: decimal("totalTradingProfit", { precision: 15, scale: 2 }).default("0"),
  winRate: decimal("winRate", { precision: 5, scale: 2 }).default("0"),
  completedLessons: int("completedLessons").default(0),
  totalLessons: int("totalLessons").default(68),
  certificatesEarned: int("certificatesEarned").default(0),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Lessons table - stores all curriculum lessons
 */
export const lessons = mysqlTable("lessons", {
  id: int("id").autoincrement().primaryKey(),
  code: varchar("code", { length: 50 }).notNull().unique(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  level: mysqlEnum("level", ["beginner", "intermediate", "advanced", "institutional"]).notNull(),
  unitNumber: int("unitNumber").notNull(),
  lessonNumber: int("lessonNumber").notNull(),
  
  contentText: text("contentText"),
  videoUrl: varchar("videoUrl", { length: 500 }),
  videoStorageKey: varchar("videoStorageKey", { length: 255 }),
  
  objectives: json("objectives"),
  prerequisites: json("prerequisites"),
  commonMistakes: text("commonMistakes"),
  
  practicalTask: text("practicalTask"),
  chartExample: varchar("chartExample", { length: 500 }),
  
  arabicResources: json("arabicResources"),
  
  hasQuiz: boolean("hasQuiz").default(true),
  quizType: mysqlEnum("quizType", ["multiple_choice", "scenario", "mixed"]).default("mixed"),
  passingScore: int("passingScore").default(70),
  
  estimatedDuration: int("estimatedDuration"),
  difficulty: mysqlEnum("difficulty", ["easy", "medium", "hard"]).default("medium"),
  orderIndex: int("orderIndex").notNull(),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Lesson = typeof lessons.$inferSelect;
export type InsertLesson = typeof lessons.$inferInsert;

/**
 * Quiz questions table
 */
export const quizQuestions = mysqlTable("quiz_questions", {
  id: int("id").autoincrement().primaryKey(),
  lessonId: int("lessonId").notNull(),
  questionText: text("questionText").notNull(),
  questionType: mysqlEnum("questionType", ["multiple_choice", "scenario", "true_false"]).notNull(),
  
  options: json("options"),
  
  scenarioDescription: text("scenarioDescription"),
  correctAnswer: text("correctAnswer"),
  answerExplanation: text("answerExplanation"),
  
  orderIndex: int("orderIndex").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type QuizQuestion = typeof quizQuestions.$inferSelect;
export type InsertQuizQuestion = typeof quizQuestions.$inferInsert;

/**
 * User lesson progress table
 */
export const userLessonProgress = mysqlTable("user_lesson_progress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  lessonId: int("lessonId").notNull(),
  
  isCompleted: boolean("isCompleted").default(false),
  completedAt: timestamp("completedAt"),
  
  quizAttempts: int("quizAttempts").default(0),
  bestQuizScore: decimal("bestQuizScore", { precision: 5, scale: 2 }).default("0"),
  lastQuizScore: decimal("lastQuizScore", { precision: 5, scale: 2 }).default("0"),
  lastQuizDate: timestamp("lastQuizDate"),
  
  practicalTaskCompleted: boolean("practicalTaskCompleted").default(false),
  practicalTaskScore: decimal("practicalTaskScore", { precision: 5, scale: 2 }).default("0"),
  
  timeSpentMinutes: int("timeSpentMinutes").default(0),
  
  userNotes: text("userNotes"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserLessonProgress = typeof userLessonProgress.$inferSelect;
export type InsertUserLessonProgress = typeof userLessonProgress.$inferInsert;

/**
 * Trading simulation table - tracks virtual trades
 */
export const tradingSimulations = mysqlTable("trading_simulations", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  lessonId: int("lessonId"),
  missionId: int("missionId"),
  
  currencyPair: varchar("currencyPair", { length: 10 }).notNull(),
  tradeType: mysqlEnum("tradeType", ["buy", "sell"]).notNull(),
  entryPrice: decimal("entryPrice", { precision: 10, scale: 5 }).notNull(),
  exitPrice: decimal("exitPrice", { precision: 10, scale: 5 }),
  
  lotSize: decimal("lotSize", { precision: 10, scale: 5 }).notNull(),
  leverage: int("leverage").default(1),
  
  stopLoss: decimal("stopLoss", { precision: 10, scale: 5 }),
  takeProfit: decimal("takeProfit", { precision: 10, scale: 5 }),
  
  status: mysqlEnum("status", ["open", "closed", "cancelled"]).default("open"),
  profitLoss: decimal("profitLoss", { precision: 15, scale: 2 }).default("0"),
  profitLossPercentage: decimal("profitLossPercentage", { precision: 5, scale: 2 }).default("0"),
  
  entryTime: datetime("entryTime").notNull(),
  exitTime: datetime("exitTime"),
  
  decisionQuality: mysqlEnum("decisionQuality", ["excellent", "good", "fair", "poor"]),
  aiAnalysis: text("aiAnalysis"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TradingSimulation = typeof tradingSimulations.$inferSelect;
export type InsertTradingSimulation = typeof tradingSimulations.$inferInsert;

/**
 * Trading missions - daily and weekly tasks
 */
export const tradingMissions = mysqlTable("trading_missions", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  
  missionType: mysqlEnum("missionType", ["daily", "weekly", "lesson_based"]).notNull(),
  difficulty: mysqlEnum("difficulty", ["easy", "medium", "hard"]).default("medium"),
  
  requiredTrades: int("requiredTrades").default(1),
  targetProfitPercentage: decimal("targetProfitPercentage", { precision: 5, scale: 2 }),
  minWinRate: decimal("minWinRate", { precision: 5, scale: 2 }),
  
  experienceReward: int("experienceReward").default(100),
  badgeReward: varchar("badgeReward", { length: 100 }),
  
  startDate: datetime("startDate").notNull(),
  endDate: datetime("endDate").notNull(),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type TradingMission = typeof tradingMissions.$inferSelect;
export type InsertTradingMission = typeof tradingMissions.$inferInsert;

/**
 * User mission progress
 */
export const userMissionProgress = mysqlTable("user_mission_progress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  missionId: int("missionId").notNull(),
  
  isCompleted: boolean("isCompleted").default(false),
  completedAt: timestamp("completedAt"),
  
  totalTrades: int("totalTrades").default(0),
  winningTrades: int("winningTrades").default(0),
  totalProfit: decimal("totalProfit", { precision: 15, scale: 2 }).default("0"),
  achievedWinRate: decimal("achievedWinRate", { precision: 5, scale: 2 }).default("0"),
  
  experienceEarned: int("experienceEarned").default(0),
  badgesEarned: json("badgesEarned"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserMissionProgress = typeof userMissionProgress.$inferSelect;
export type InsertUserMissionProgress = typeof userMissionProgress.$inferInsert;

/**
 * Learning schedule - daily and weekly plans
 */
export const learningSchedules = mysqlTable("learning_schedules", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  
  scheduleType: mysqlEnum("scheduleType", ["daily", "weekly"]).notNull(),
  dayOfWeek: int("dayOfWeek"),
  
  assignedLessons: json("assignedLessons"),
  assignedMissions: json("assignedMissions"),
  
  suggestedStartTime: varchar("suggestedStartTime", { length: 5 }),
  estimatedDuration: int("estimatedDuration"),
  
  isCompleted: boolean("isCompleted").default(false),
  completedAt: timestamp("completedAt"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type LearningSchedule = typeof learningSchedules.$inferSelect;
export type InsertLearningSchedule = typeof learningSchedules.$inferInsert;

/**
 * Certificates earned by users
 */
export const certificates = mysqlTable("certificates", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  
  certificateType: mysqlEnum("certificateType", [
    "beginner_completion",
    "intermediate_completion",
    "advanced_completion",
    "institutional_completion",
    "professional_mastery",
  ]).notNull(),
  
  level: mysqlEnum("level", ["beginner", "intermediate", "advanced", "institutional"]),
  
  certificateCode: varchar("certificateCode", { length: 50 }).notNull().unique(),
  issuedDate: timestamp("issuedDate").defaultNow(),
  
  finalScore: decimal("finalScore", { precision: 5, scale: 2 }).notNull(),
  totalLessonsCompleted: int("totalLessonsCompleted").notNull(),
  averageQuizScore: decimal("averageQuizScore", { precision: 5, scale: 2 }).notNull(),
  
  isPublic: boolean("isPublic").default(false),
  shareUrl: varchar("shareUrl", { length: 500 }),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Certificate = typeof certificates.$inferSelect;
export type InsertCertificate = typeof certificates.$inferInsert;

/**
 * Performance analytics - aggregated metrics
 */
export const performanceAnalytics = mysqlTable("performance_analytics", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  
  totalLessonsCompleted: int("totalLessonsCompleted").default(0),
  averageLessonScore: decimal("averageLessonScore", { precision: 5, scale: 2 }).default("0"),
  averageQuizScore: decimal("averageQuizScore", { precision: 5, scale: 2 }).default("0"),
  
  totalTrades: int("totalTrades").default(0),
  winningTrades: int("winningTrades").default(0),
  losingTrades: int("losingTrades").default(0),
  winRate: decimal("winRate", { precision: 5, scale: 2 }).default("0"),
  profitFactor: decimal("profitFactor", { precision: 10, scale: 4 }).default("0"),
  totalProfit: decimal("totalProfit", { precision: 15, scale: 2 }).default("0"),
  maxDrawdown: decimal("maxDrawdown", { precision: 5, scale: 2 }).default("0"),
  
  averageRiskRewardRatio: decimal("averageRiskRewardRatio", { precision: 5, scale: 2 }).default("0"),
  sharpeRatio: decimal("sharpeRatio", { precision: 5, scale: 2 }).default("0"),
  
  totalStudyHours: int("totalStudyHours").default(0),
  missionsCompleted: int("missionsCompleted").default(0),
  currentStreak: int("currentStreak").default(0),
  
  lastUpdated: timestamp("lastUpdated").defaultNow().onUpdateNow(),
});

export type PerformanceAnalytics = typeof performanceAnalytics.$inferSelect;
export type InsertPerformanceAnalytics = typeof performanceAnalytics.$inferInsert;

/**
 * Notifications table
 */
export const notifications = mysqlTable("notifications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  
  type: mysqlEnum("type", [
    "lesson_reminder",
    "mission_reminder",
    "achievement_unlocked",
    "quiz_result",
    "certificate_earned",
    "system_update",
  ]).notNull(),
  
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message"),
  
  relatedLessonId: int("relatedLessonId"),
  relatedMissionId: int("relatedMissionId"),
  
  isRead: boolean("isRead").default(false),
  readAt: timestamp("readAt"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = typeof notifications.$inferInsert;

/**
 * AI Chat history for educational assistant
 */
export const aiChatHistory = mysqlTable("ai_chat_history", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  
  lessonId: int("lessonId"),
  
  userMessage: text("userMessage").notNull(),
  aiResponse: text("aiResponse").notNull(),
  
  messageType: mysqlEnum("messageType", [
    "concept_explanation",
    "quiz_help",
    "trading_analysis",
    "general_question",
  ]).notNull(),
  
  isHelpful: boolean("isHelpful"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type AIChatHistory = typeof aiChatHistory.$inferSelect;
export type InsertAIChatHistory = typeof aiChatHistory.$inferInsert;

/**
 * Resources library - curated learning materials
 */
export const resourcesLibrary = mysqlTable("resources_library", {
  id: int("id").autoincrement().primaryKey(),
  
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  url: varchar("url", { length: 500 }).notNull(),
  
  resourceType: mysqlEnum("resourceType", [
    "article",
    "video",
    "book",
    "course",
    "podcast",
    "tool",
  ]).notNull(),
  
  language: varchar("language", { length: 10 }).default("ar"),
  difficulty: mysqlEnum("difficulty", ["easy", "medium", "hard"]).default("medium"),
  
  relatedLessons: json("relatedLessons"),
  
  author: varchar("author", { length: 255 }),
  isFree: boolean("isFree").default(true),
  rating: decimal("rating", { precision: 3, scale: 2 }),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ResourcesLibrary = typeof resourcesLibrary.$inferSelect;
export type InsertResourcesLibrary = typeof resourcesLibrary.$inferInsert;

/**
 * Badges and achievements
 */
export const badges = mysqlTable("badges", {
  id: int("id").autoincrement().primaryKey(),
  
  code: varchar("code", { length: 100 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  
  badgeType: mysqlEnum("badgeType", [
    "milestone",
    "achievement",
    "skill",
    "challenge",
  ]).notNull(),
  
  iconUrl: varchar("iconUrl", { length: 500 }),
  
  unlockCriteria: json("unlockCriteria"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Badge = typeof badges.$inferSelect;
export type InsertBadge = typeof badges.$inferInsert;

/**
 * User badges earned
 */
export const userBadges = mysqlTable("user_badges", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  badgeId: int("badgeId").notNull(),
  
  unlockedAt: timestamp("unlockedAt").defaultNow(),
});

export type UserBadge = typeof userBadges.$inferSelect;
export type InsertUserBadge = typeof userBadges.$inferInsert;