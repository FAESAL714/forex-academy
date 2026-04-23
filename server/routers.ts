import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import {
  getAllLessons,
  getLessonsByLevel,
  getLessonById,
  getUserLessonProgress,
  getUserCompletedLessonsCount,
  upsertUserLessonProgress,
  getQuizQuestionsByLesson,
  getUserTradingSimulations,
  getUserTradingStats,
  getUserPerformanceAnalytics,
  upsertPerformanceAnalytics,
  getUserCertificates,
  getUserNotifications,
  getUserSchedules,
  getResourcesByLesson,
  getUserBadges,
  getUserChatHistory,
  saveChatMessage,
  getUserById,
} from "./db";
import { invokeLLM } from "./_core/llm";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  lessons: router({
    getAll: publicProcedure.query(async () => {
      return await getAllLessons();
    }),

    getByLevel: publicProcedure
      .input(z.enum(["beginner", "intermediate", "advanced", "institutional"]))
      .query(async ({ input }) => {
        return await getLessonsByLevel(input);
      }),

    getById: publicProcedure.input(z.number()).query(async ({ input }) => {
      const lesson = await getLessonById(input);
      if (!lesson) {
        throw new Error("Lesson not found");
      }
      return lesson;
    }),

    getWithQuiz: publicProcedure.input(z.number()).query(async ({ input }) => {
      const lesson = await getLessonById(input);
      if (!lesson) {
        throw new Error("Lesson not found");
      }

      const questions = await getQuizQuestionsByLesson(input);

      return {
        lesson,
        questions,
      };
    }),

    getUserProgress: protectedProcedure
      .input(z.number())
      .query(async ({ input, ctx }) => {
        const progress = await getUserLessonProgress(ctx.user.id, input);
        return progress || null;
      }),

    markCompleted: protectedProcedure
      .input(
        z.object({
          lessonId: z.number(),
          quizScore: z.number().optional(),
          timeSpentMinutes: z.number().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        await upsertUserLessonProgress(ctx.user.id, input.lessonId, {
          isCompleted: true,
          completedAt: new Date(),
          bestQuizScore: input.quizScore ? input.quizScore.toString() : undefined,
          lastQuizScore: input.quizScore ? input.quizScore.toString() : undefined,
          lastQuizDate: input.quizScore ? new Date() : undefined,
          timeSpentMinutes: input.timeSpentMinutes || 0,
          quizAttempts: input.quizScore ? 1 : 0,
        });

        const completedCount = await getUserCompletedLessonsCount(ctx.user.id);
        const totalLessons = 68;
        const progressPercentage = (completedCount / totalLessons) * 100;

        await upsertPerformanceAnalytics(ctx.user.id, {
          totalLessonsCompleted: completedCount,
          averageLessonScore: input.quizScore ? input.quizScore.toString() : "0",
        });

        return {
          success: true,
          progressPercentage,
        };
      }),
  }),

  trading: router({
    getSimulations: protectedProcedure
      .input(z.number().optional())
      .query(async ({ input, ctx }) => {
        return await getUserTradingSimulations(ctx.user.id, input || 50);
      }),

    getStats: protectedProcedure.query(async ({ ctx }) => {
      return await getUserTradingStats(ctx.user.id);
    }),
  }),

  analytics: router({
    getPerformance: protectedProcedure.query(async ({ ctx }) => {
      const analytics = await getUserPerformanceAnalytics(ctx.user.id);
      return (
        analytics || {
          userId: ctx.user.id,
          totalLessonsCompleted: 0,
          averageLessonScore: 0,
          averageQuizScore: 0,
          totalTrades: 0,
          winRate: 0,
          totalProfit: 0,
        }
      );
    }),

    getCertificates: protectedProcedure.query(async ({ ctx }) => {
      return await getUserCertificates(ctx.user.id);
    }),

    getNotifications: protectedProcedure
      .input(z.number().optional())
      .query(async ({ input, ctx }) => {
        return await getUserNotifications(ctx.user.id, input || 20);
      }),

    getSchedule: protectedProcedure.query(async ({ ctx }) => {
      return await getUserSchedules(ctx.user.id);
    }),

    getBadges: protectedProcedure.query(async ({ ctx }) => {
      return await getUserBadges(ctx.user.id);
    }),
  }),

  resources: router({
    getByLesson: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return await getResourcesByLesson(input);
      }),
  }),

  aiAssistant: router({
    getChatHistory: protectedProcedure
      .input(z.number().optional())
      .query(async ({ input, ctx }) => {
        return await getUserChatHistory(ctx.user.id, input || 50);
      }),

    sendMessage: protectedProcedure
      .input(
        z.object({
          message: z.string(),
          lessonId: z.number().optional(),
          messageType: z.enum([
            "concept_explanation",
            "quiz_help",
            "trading_analysis",
            "general_question",
          ]),
        })
      )
      .mutation(async ({ input, ctx }) => {
        try {
          const response = await invokeLLM({
            messages: [
              {
                role: "system",
                content: `أنت مساعد تعليمي متخصص في تعليم تداول الفوركس.
                أجب على أسئلة المتعلمين بشكل واضح ومفصل باللغة العربية.
                ركز على المفاهيم الأساسية والتطبيق العملي.`,
              },
              {
                role: "user",
                content: input.message,
              },
            ],
          });

          const aiResponse =
            response.choices[0]?.message?.content || "عذراً، لم أتمكن من الإجابة.";

          await saveChatMessage({
            userId: ctx.user.id,
            lessonId: input.lessonId,
            userMessage: input.message,
            aiResponse: aiResponse.toString(),
            messageType: input.messageType,
          });

          return {
            success: true,
            response: aiResponse,
          };
        } catch (error) {
          console.error("AI Assistant error:", error);
          return {
            success: false,
            response: "عذراً، حدث خطأ في معالجة طلبك.",
          };
        }
      }),
  }),

  profile: router({
    getProfile: protectedProcedure.query(async ({ ctx }) => {
      const user = await getUserById(ctx.user.id);
      const completedLessons = await getUserCompletedLessonsCount(ctx.user.id);
      const stats = await getUserTradingStats(ctx.user.id);
      const certificates = await getUserCertificates(ctx.user.id);

      return {
        user,
        completedLessons,
        totalLessons: 68,
        tradingStats: stats,
        certificatesCount: certificates.length,
      };
    }),
  }),
});

export type AppRouter = typeof appRouter;
