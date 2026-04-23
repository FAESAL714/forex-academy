import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { ArrowRight, Play, CheckCircle2 } from "lucide-react";
import { Link, useParams } from "wouter";
import { useState } from "react";

export default function LessonDetail() {
  const { user } = useAuth();
  const { id } = useParams();
  const lessonId = parseInt(id || "0");
  const [showQuiz, setShowQuiz] = useState(false);

  const { data: lesson } = trpc.lessons.getWithQuiz.useQuery(lessonId);
  const { data: progress } = trpc.lessons.getUserProgress.useQuery(lessonId);
  const markCompletedMutation = trpc.lessons.markCompleted.useMutation();

  const handleMarkCompleted = async () => {
    await markCompletedMutation.mutateAsync({
      lessonId,
      quizScore: 85,
      timeSpentMinutes: 30,
    });
  };

  if (!lesson) {
    return <div className="text-white text-center py-20">جاري التحميل...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      {/* Header */}
      <div className="border-b border-blue-900/30 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/dashboard">
            <Button variant="ghost" className="text-slate-300">← العودة</Button>
          </Link>
          <h1 className="text-xl font-bold text-white">{lesson.lesson.title}</h1>
          <div className="w-20"></div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Video Section */}
            <Card className="bg-slate-900/50 border-blue-800/30 overflow-hidden">
              <div className="aspect-video bg-slate-800 flex items-center justify-center">
                <Play className="w-16 h-16 text-blue-400" />
              </div>
              <CardContent className="pt-6">
                <p className="text-slate-300">فيديو تطبيقي: {lesson.lesson.title}</p>
              </CardContent>
            </Card>

            {/* Lesson Content */}
            <Card className="bg-slate-900/50 border-blue-800/30">
              <CardHeader>
                <CardTitle className="text-white">محتوى الدرس</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="prose prose-invert max-w-none">
                  <p className="text-slate-300 leading-relaxed">
                    {lesson.lesson.fullContent || "محتوى الدرس التفصيلي سيظهر هنا مع شرح مفصل لجميع المفاهيم الأساسية والتطبيقات العملية."}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Practical Example */}
            <Card className="bg-slate-900/50 border-blue-800/30">
              <CardHeader>
                <CardTitle className="text-white">تطبيق عملي على الشارتات</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-slate-800 rounded-lg p-6 h-64 flex items-center justify-center">
                  <p className="text-slate-400">سيتم عرض شارت حقيقي مع التطبيق العملي هنا</p>
                </div>
              </CardContent>
            </Card>

            {/* Quiz Section */}
            {!showQuiz && (
              <Button 
                onClick={() => setShowQuiz(true)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-6"
              >
                ابدأ الاختبار <ArrowRight className="mr-2" />
              </Button>
            )}

            {showQuiz && lesson.questions && (
              <Card className="bg-slate-900/50 border-blue-800/30">
                <CardHeader>
                  <CardTitle className="text-white">اختبار الدرس</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {lesson.questions.map((question, idx) => (
                    <div key={idx} className="space-y-3">
                      <p className="text-white font-medium">{idx + 1}. {question.questionText}</p>
                      <div className="space-y-2">
                        {JSON.parse(question.options || "[]").map((option: string, optIdx: number) => (
                          <label key={optIdx} className="flex items-center gap-3 cursor-pointer">
                            <input type="radio" name={`q${idx}`} className="w-4 h-4" />
                            <span className="text-slate-300">{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                  <Button 
                    onClick={handleMarkCompleted}
                    className="w-full bg-green-600 hover:bg-green-700 text-lg py-6"
                  >
                    إرسال الإجابات
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress Card */}
            <Card className="bg-slate-900/50 border-blue-800/30">
              <CardHeader>
                <CardTitle className="text-white text-sm">حالة الدرس</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  {progress?.isCompleted ? (
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                  ) : (
                    <div className="w-6 h-6 rounded-full border-2 border-blue-400"></div>
                  )}
                  <span className="text-slate-300">
                    {progress?.isCompleted ? "مكتمل" : "قيد الدراسة"}
                  </span>
                </div>
                {progress?.bestQuizScore && (
                  <div>
                    <p className="text-slate-400 text-sm">أفضل درجة</p>
                    <p className="text-white text-lg font-bold">{progress.bestQuizScore}%</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Lesson Info */}
            <Card className="bg-slate-900/50 border-blue-800/30">
              <CardHeader>
                <CardTitle className="text-white text-sm">معلومات الدرس</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <p className="text-slate-400">المستوى</p>
                  <p className="text-white font-medium capitalize">{lesson.lesson.level}</p>
                </div>
                <div>
                  <p className="text-slate-400">المدة المتوقعة</p>
                  <p className="text-white font-medium">{lesson.lesson.estimatedMinutes} دقيقة</p>
                </div>
                <div>
                  <p className="text-slate-400">عدد الأسئلة</p>
                  <p className="text-white font-medium">{lesson.questions?.length || 0}</p>
                </div>
              </CardContent>
            </Card>

            {/* Resources */}
            <Card className="bg-slate-900/50 border-blue-800/30">
              <CardHeader>
                <CardTitle className="text-white text-sm">مصادر إضافية</CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full text-blue-400 border-blue-400">
                  عرض المصادر
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
