import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { BookOpen, TrendingUp, Award, Target, BarChart3, Zap } from "lucide-react";
import { Link } from "wouter";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const { user } = useAuth();
  const [activeLevel, setActiveLevel] = useState<"beginner" | "intermediate" | "advanced" | "institutional">("beginner");

  const { data: profile } = trpc.profile.getProfile.useQuery(undefined, { enabled: !!user });
  const { data: lessons } = trpc.lessons.getByLevel.useQuery(activeLevel);
  const { data: analytics } = trpc.analytics.getPerformance.useQuery();
  const { data: certificates } = trpc.analytics.getCertificates.useQuery();

  const levels = [
    { id: "beginner", name: "المبتدئين", icon: BookOpen },
    { id: "intermediate", name: "المتوسط", icon: TrendingUp },
    { id: "advanced", name: "المتقدم", icon: Target },
    { id: "institutional", name: "المؤسسي", icon: Zap },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      {/* Header */}
      <div className="border-b border-blue-900/30 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">أكاديمية الفوركس</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-300">{user?.name}</span>
            <Link href="/profile">
              <Button variant="outline" size="sm">الملف الشخصي</Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">أهلاً بك، {user?.name}</h1>
          <p className="text-slate-300">استمر في رحلتك التعليمية وطور مهاراتك في التداول</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="bg-slate-900/50 border-blue-800/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300">الدروس المكتملة</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{profile?.completedLessons || 0}</div>
              <p className="text-xs text-slate-400 mt-1">من {profile?.totalLessons || 68}</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-blue-800/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300">متوسط الدرجات</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{analytics?.averageLessonScore || 0}%</div>
              <p className="text-xs text-slate-400 mt-1">في الاختبارات</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-blue-800/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300">الشهادات</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{certificates?.length || 0}</div>
              <p className="text-xs text-slate-400 mt-1">تم إنجازها</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-blue-800/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300">معدل الفوز</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{analytics?.winRate || 0}%</div>
              <p className="text-xs text-slate-400 mt-1">في المحاكاة</p>
            </CardContent>
          </Card>
        </div>

        {/* Levels Navigation */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">المستويات التعليمية</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {levels.map((level) => {
              const Icon = level.icon;
              return (
                <button
                  key={level.id}
                  onClick={() => setActiveLevel(level.id as any)}
                  className={`p-4 rounded-lg border transition-all ${
                    activeLevel === level.id
                      ? "bg-blue-600/20 border-blue-500 shadow-lg shadow-blue-500/20"
                      : "bg-slate-900/50 border-blue-800/30 hover:border-blue-600/50"
                  }`}
                >
                  <Icon className="w-6 h-6 text-blue-400 mb-2" />
                  <p className="text-white font-medium">{level.name}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Lessons List */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">الدروس</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lessons?.map((lesson) => (
              <Link key={lesson.id} href={`/lesson/${lesson.id}`}>
                <Card className="bg-slate-900/50 border-blue-800/30 hover:border-blue-600/50 transition-all cursor-pointer h-full">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">{lesson.title}</CardTitle>
                    <CardDescription className="text-slate-400">{lesson.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-400">{lesson.estimatedMinutes} دقيقة</span>
                      <Button size="sm" variant="outline">ابدأ</Button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/trading-simulator">
            <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-600/50 hover:border-blue-500 transition-all cursor-pointer">
              <CardHeader>
                <BarChart3 className="w-8 h-8 text-blue-400 mb-2" />
                <CardTitle className="text-white">محاكاة التداول</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300">تدرب على التداول بأموال افتراضية</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/analytics">
            <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-600/50 hover:border-green-500 transition-all cursor-pointer">
              <CardHeader>
                <Award className="w-8 h-8 text-green-400 mb-2" />
                <CardTitle className="text-white">التحليلات</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300">عرض تقدمك والإحصائيات</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/ai-assistant">
            <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-600/50 hover:border-purple-500 transition-all cursor-pointer">
              <CardHeader>
                <Zap className="w-8 h-8 text-purple-400 mb-2" />
                <CardTitle className="text-white">المساعد الذكي</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300">اسأل عن مفاهيم التداول</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
