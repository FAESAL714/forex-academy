import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Send, MessageCircle, Zap } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function AIAssistant() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: chatHistory } = trpc.aiAssistant.getChatHistory.useQuery();
  const sendMessageMutation = trpc.aiAssistant.sendMessage.useMutation();

  useEffect(() => {
    if (chatHistory) {
      setMessages(chatHistory.map((msg) => ({
        id: msg.id,
        type: msg.messageType,
        userMessage: msg.userMessage,
        aiResponse: msg.aiResponse,
      })));
    }
  }, [chatHistory]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    setLoading(true);
    const userMsg = input;
    setInput("");

    try {
      const result = await sendMessageMutation.mutateAsync({
        message: userMsg,
        messageType: "general_question",
      });

      if (result.success) {
        setMessages([
          ...messages,
          {
            userMessage: userMsg,
            aiResponse: result.response,
            type: "general_question",
          },
        ]);
      }
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      {/* Header */}
      <div className="border-b border-blue-900/30 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center gap-2">
          <Zap className="w-6 h-6 text-purple-400" />
          <h1 className="text-2xl font-bold text-white">المساعد الذكي التعليمي</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Chat Area */}
          <div className="lg:col-span-3">
            <Card className="bg-slate-900/50 border-blue-800/30 h-[600px] flex flex-col">
              {/* Messages */}
              <CardContent className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.length === 0 ? (
                  <div className="h-full flex items-center justify-center">
                    <div className="text-center">
                      <MessageCircle className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                      <p className="text-slate-400">ابدأ محادثة مع المساعد الذكي</p>
                      <p className="text-slate-500 text-sm mt-2">اسأل عن مفاهيم التداول والاستراتيجيات</p>
                    </div>
                  </div>
                ) : (
                  messages.map((msg, idx) => (
                    <div key={idx} className="space-y-3">
                      {/* User Message */}
                      <div className="flex justify-end">
                        <div className="bg-blue-600/30 border border-blue-500/50 rounded-lg p-3 max-w-xs">
                          <p className="text-white text-sm">{msg.userMessage}</p>
                        </div>
                      </div>

                      {/* AI Response */}
                      <div className="flex justify-start">
                        <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-3 max-w-xs">
                          <p className="text-slate-300 text-sm leading-relaxed">{msg.aiResponse}</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
                <div ref={messagesEndRef} />
              </CardContent>

              {/* Input Area */}
              <div className="border-t border-blue-900/30 p-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder="اكتب سؤالك هنا..."
                    className="flex-1 bg-slate-800 border border-blue-800/30 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-600"
                    disabled={loading}
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={loading || !input.trim()}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar - Quick Questions */}
          <div className="space-y-6">
            <Card className="bg-slate-900/50 border-blue-800/30">
              <CardHeader>
                <CardTitle className="text-white text-sm">أسئلة شائعة</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {quickQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setInput(q);
                      setTimeout(() => handleSendMessage(), 100);
                    }}
                    className="w-full text-left text-sm text-slate-300 hover:text-blue-400 p-2 rounded hover:bg-slate-800/50 transition-all"
                  >
                    {q}
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* Tips */}
            <Card className="bg-slate-900/50 border-blue-800/30">
              <CardHeader>
                <CardTitle className="text-white text-sm">نصائح الاستخدام</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-slate-400">
                <p>• اسأل عن مفاهيم محددة</p>
                <p>• اطلب شرح استراتيجيات</p>
                <p>• استفسر عن تحليل الصفقات</p>
                <p>• اطلب نصائح تداولية</p>
              </CardContent>
            </Card>

            {/* Info */}
            <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-600/50">
              <CardHeader>
                <CardTitle className="text-white text-sm">معلومات</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-300">
                <p>المساعد الذكي متاح 24/7 للإجابة على أسئلتك التعليمية والتداولية.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

const quickQuestions = [
  "ما هو الفوركس وكيف يعمل؟",
  "شرح التحليل الفني",
  "ما هي الرافعة المالية؟",
  "كيف أدير المخاطر؟",
  "ما هي أفضل استراتيجيات التداول؟",
  "كيف أحلل الشموع اليابانية؟",
];
