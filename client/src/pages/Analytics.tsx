import { useAuth } from "@/_core/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Award, TrendingUp, Target, Zap } from "lucide-react";

export default function Analytics() {
  const { user } = useAuth();
  const { data: analytics } = trpc.analytics.getPerformance.useQuery();
  const { data: certificates } = trpc.analytics.getCertificates.useQuery();
  const { data: badges } = trpc.analytics.getBadges.useQuery();

  const chartData = [
    { name: "الأسبوع 1", score: 65 },
    { name: "الأسبوع 2", score: 72 },
    { name: "الأسبوع 3", score: 78 },
    { name: "الأسبوع 4", score: 85 },
  ];

  const tradingData = [
    { name: "رابحة", value: analytics?.winningTrades || 0 },
    { name: "خاسرة", value: analytics?.losingTrades || 0 },
  ];

  const COLORS = ["#10b981", "#ef4444"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      {/* Header */}
      <div className="border-b border-blue-900/30 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-white">التحليلات والإحصائيات</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="bg-slate-900/50 border-blue-800/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <Target className="w-4 h-4" /> الدروس المكتملة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{analytics?.totalLessonsCompleted || 0}</div>
              <p className="text-xs text-slate-400 mt-1">من 68 درس</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-blue-800/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" /> متوسط الدرجات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{analytics?.averageLessonScore || 0}%</div>
              <p className="text-xs text-slate-400 mt-1">في الاختبارات</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-blue-800/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <Award className="w-4 h-4" /> الشهادات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{certificates?.length || 0}</div>
              <p className="text-xs text-slate-400 mt-1">تم إنجازها</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-blue-800/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <Zap className="w-4 h-4" /> معدل الفوز
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{analytics?.winRate?.toFixed(1) || 0}%</div>
              <p className="text-xs text-slate-400 mt-1">في المحاكاة</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Progress Chart */}
          <Card className="bg-slate-900/50 border-blue-800/30">
            <CardHeader>
              <CardTitle className="text-white">تطور الدرجات</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #0369a1" }} />
                  <Legend />
                  <Line type="monotone" dataKey="score" stroke="#0ea5e9" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Trading Performance */}
          <Card className="bg-slate-900/50 border-blue-800/30">
            <CardHeader>
              <CardTitle className="text-white">أداء التداول</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={tradingData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {COLORS.map((color, index) => (
                      <Cell key={`cell-${index}`} fill={color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Certificates */}
        {certificates && certificates.length > 0 && (
          <Card className="bg-slate-900/50 border-blue-800/30">
            <CardHeader>
              <CardTitle className="text-white">الشهادات المحققة</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {certificates.map((cert) => (
                  <div key={cert.id} className="bg-gradient-to-br from-yellow-600/20 to-orange-600/20 border border-yellow-600/50 rounded-lg p-4">
                    <Award className="w-8 h-8 text-yellow-400 mb-2" />
                    <p className="text-white font-bold">{cert.level}</p>
                    <p className="text-slate-400 text-sm">الدرجة: {cert.finalScore}%</p>
                    <p className="text-slate-400 text-xs mt-2">
                      {new Date(cert.issuedDate || "").toLocaleDateString("ar-SA")}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Badges */}
        {badges && badges.length > 0 && (
          <Card className="bg-slate-900/50 border-blue-800/30 mt-8">
            <CardHeader>
              <CardTitle className="text-white">الإنجازات والشارات</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {badges.map((badgeItem) => (
                  <div key={badgeItem.userBadge.id} className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-600/50 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Zap className="w-8 h-8 text-purple-400" />
                    </div>
                    <p className="text-white text-sm font-medium">{badgeItem.badge.name}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
