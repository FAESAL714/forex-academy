import { getDb } from "./db";
import { lessons, quizQuestions } from "../drizzle/schema";

const curriculumData = {
  beginner: [
    { title: "ما هو الفوركس", description: "مقدمة شاملة عن سوق الفوركس", minutes: 25 },
    { title: "ماذا نتداول في الفوركس", description: "شرح أزواج العملات", minutes: 30 },
    { title: "من أين تأتي أسعار الصرف", description: "آلية تحديد الأسعار", minutes: 28 },
    { title: "تصنيف العملات وأنواعها", description: "تصنيفات العملات الرئيسية", minutes: 32 },
    { title: "أنواع الصفقات في الفوركس", description: "8 أنواع من الصفقات", minutes: 35 },
    { title: "ما هو البيب", description: "شرح وحدة البيب", minutes: 20 },
    { title: "ما هو اللوت وأنواعه", description: "حجم اللوت والأنواع", minutes: 25 },
    { title: "السبريد والكومشن والسواب", description: "تكاليف التداول", minutes: 30 },
    { title: "اختبار المستوى الأول", description: "اختبار شامل", minutes: 45 },
  ],
  intermediate: [
    { title: "من هو عدوك في السوق", description: "المشاركون في السوق", minutes: 28 },
    { title: "أوقات جلسات التداول", description: "جلسات التداول الرئيسية", minutes: 32 },
    { title: "مميزات التداول في الفوركس", description: "المقارنة مع الأسواق الأخرى", minutes: 35 },
    { title: "ما هي الفيوتشرز", description: "شرح العقود الآجلة", minutes: 30 },
    { title: "الهامش المتاح والمارجن", description: "إدارة الهامش", minutes: 40 },
    { title: "الرافعة المالية", description: "الرافعة وعلاقتها بالمارجن", minutes: 35 },
    { title: "تصنيفات وتقييمات الحساب", description: "مؤشرات الأداء", minutes: 38 },
    { title: "اختبار المستوى الثاني", description: "اختبار شامل", minutes: 45 },
  ],
  advanced: [
    { title: "أنواع الحسابات", description: "أنواع الحسابات المختلفة", minutes: 32 },
    { title: "البروكرات والفرق بينها", description: "أنواع البروكرات", minutes: 40 },
    { title: "كيف تختار بروكرك", description: "معايير اختيار البروكر", minutes: 35 },
    { title: "بوابات المدفوعات", description: "طرق الدفع والسحب", minutes: 28 },
    { title: "منصات التداول", description: "شرح منصات التداول", minutes: 38 },
    { title: "اختبار المستوى الثالث", description: "اختبار شامل", minutes: 45 },
  ],
  institutional: [
    { title: "مقدمة في فيزياء الاقتصاد", description: "تطبيق الفيزياء على الأسواق", minutes: 50 },
    { title: "مقدمة في إقتصاد الإحصائيات", description: "الإحصائيات في التداول", minutes: 48 },
    { title: "الترددات الداخلية والخارجية", description: "تحليل الترددات", minutes: 45 },
    { title: "نظرية الإتزان (ناش)", description: "نظرية ناش الاقتصادية", minutes: 50 },
    { title: "اختبار المستوى النهائي", description: "اختبار شامل", minutes: 60 },
  ],
};

export async function seedDatabase() {
  const db = await getDb();
  if (!db) {
    console.log("Database not available for seeding");
    return;
  }

  try {
    let lessonId = 1;

    // Seed beginner lessons
    for (const lesson of curriculumData.beginner) {
      await db.insert(lessons).values({
        title: lesson.title,
        description: lesson.description,
        level: "beginner",
        unitNumber: 1,
        lessonNumber: lessonId,
        contentText: `محتوى الدرس: ${lesson.title}`,
        estimatedMinutes: lesson.minutes,
        videoUrl: `https://example.com/videos/lesson-${lessonId}.mp4`,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      lessonId++;
    }

    // Seed intermediate lessons
    for (const lesson of curriculumData.intermediate) {
      await db.insert(lessons).values({
        title: lesson.title,
        description: lesson.description,
        level: "intermediate",
        unitNumber: 2,
        lessonNumber: lessonId,
        contentText: `محتوى الدرس: ${lesson.title}`,
        estimatedMinutes: lesson.minutes,
        videoUrl: `https://example.com/videos/lesson-${lessonId}.mp4`,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      lessonId++;
    }

    // Seed advanced lessons
    for (const lesson of curriculumData.advanced) {
      await db.insert(lessons).values({
        title: lesson.title,
        description: lesson.description,
        level: "advanced",
        unitNumber: 3,
        lessonNumber: lessonId,
        contentText: `محتوى الدرس: ${lesson.title}`,
        estimatedMinutes: lesson.minutes,
        videoUrl: `https://example.com/videos/lesson-${lessonId}.mp4`,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      lessonId++;
    }

    // Seed institutional lessons
    for (const lesson of curriculumData.institutional) {
      await db.insert(lessons).values({
        title: lesson.title,
        description: lesson.description,
        level: "institutional",
        unitNumber: 4,
        lessonNumber: lessonId,
        contentText: `محتوى الدرس: ${lesson.title}`,
        estimatedMinutes: lesson.minutes,
        videoUrl: `https://example.com/videos/lesson-${lessonId}.mp4`,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      lessonId++;
    }

    console.log("✅ Database seeded successfully with curriculum data");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}

// Run seeding
seedDatabase();
