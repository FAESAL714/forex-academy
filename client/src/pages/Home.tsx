import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getLoginUrl } from "@/const";
import { ArrowRight, BarChart3, BookOpen, Zap, Users, Award, TrendingUp } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const { user, isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Dashboard />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-blue-900/30 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">أكاديمية الفوركس</span>
          </div>
          <a href={getLoginUrl()}>
            <Button className="bg-blue-600 hover:bg-blue-700">دخول</Button>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
              تعلم تداول الفوركس <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">بمستوى احترافي</span>
            </h1>
            <p className="text-xl text-slate-300">
              منصة تعليمية شاملة تأخذك من المبتدئ إلى المتداول المحترف، مع محاكاة سوق حقيقية ومساعد ذكاء اصطناعي متخصص.
            </p>
            <div className="flex gap-4">
              <a href={getLoginUrl()}>
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg">
                  ابدأ الآن <ArrowRight className="mr-2 w-5 h-5" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-white text-center mb-16">المميزات الرئيسية</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <Card key={idx} className="bg-slate-900/50 border-blue-800/30 hover:border-blue-600/50 transition-all">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-white">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-blue-900/30 bg-slate-950/80 backdrop-blur-md mt-20">
        <div className="container mx-auto px-4 py-12 text-center text-slate-400">
          <p>&copy; 2026 أكاديمية الفوركس. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      <nav className="border-b border-blue-900/30 bg-slate-950/80 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">أكاديمية الفوركس</span>
          </div>
          <Link href="/dashboard">
            <Button>الذهاب إلى لوحة التحكم</Button>
          </Link>
        </div>
      </nav>
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-bold text-white mb-4">مرحباً بك في أكاديمية الفوركس</h1>
        <p className="text-xl text-slate-300 mb-8">انتقل إلى لوحة التحكم لبدء رحلتك التعليمية</p>
      </div>
    </div>
  );
}

const features = [
  {
    icon: BookOpen,
    title: "68 درس شامل",
    description: "منهج متسلسل من المبتدئ إلى المستوى المؤسسي مع شروحات مفصلة وفيديوهات تطبيقية",
  },
  {
    icon: BarChart3,
    title: "محاكاة سوق حقيقية",
    description: "تدرب على التداول بأموال افتراضية مع أسعار حقيقية وظروف سوق واقعية",
  },
  {
    icon: Zap,
    title: "مساعد ذكاء اصطناعي",
    description: "احصل على إجابات فورية وتحليلات متقدمة من مساعد متخصص في التداول",
  },
  {
    icon: Award,
    title: "شهادات معترف بها",
    description: "احصل على شهادات قابلة للمشاركة عند إكمال كل مستوى تعليمي",
  },
  {
    icon: TrendingUp,
    title: "تحليلات متقدمة",
    description: "تابع تقدمك مع لوحة تحليلات شاملة تعرض جميع مؤشرات الأداء",
  },
  {
    icon: Users,
    title: "مجتمع نشط",
    description: "تواصل مع متعلمين آخرين وشارك تجاربك وخبراتك في التداول",
  },
];
