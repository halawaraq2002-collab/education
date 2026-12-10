import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Sparkles,
  Send,
  AlertTriangle,
  Lightbulb,
  Wrench,
  BookOpen,
  X,
  Bot,
  User,
  Copy,
  Check,
} from 'lucide-react';

interface AiAssistantProps {
  currentCode: {
    html: string;
    css: string;
    js: string;
  };
  lessonContext?: {
    courseTitle?: string;
    lessonTitle?: string;
    objective?: string;
  };
  onClose?: () => void;
}

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

export const AiAssistant: React.FC<AiAssistantProps> = ({
  currentCode,
  lessonContext,
  onClose,
}) => {
  const { language, t } = useAuth();

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: t('aiWelcomeMessage'),
      timestamp: new Date().toLocaleTimeString(language === 'ar' ? 'ar-SA' : 'en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const sendQuery = async (
    mode: 'analyze' | 'explain' | 'hint' | 'debug' | 'chat',
    promptText?: string
  ) => {
    const textToSend = promptText || inputText;
    if (!textToSend.trim() && mode === 'chat') return;

    const locale = language === 'ar' ? 'ar-SA' : 'en-US';
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend || getModeLabel(mode),
      timestamp: new Date().toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!promptText) setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: currentCode,
          mode,
          prompt: textToSend,
          lessonContext,
          language,
        }),
      });

      const data = await response.json();
      const aiReply =
        data.reply ||
        data.error ||
        (language === 'ar'
          ? 'عذراً، حدث خطأ أثناء معالجة الرد البرمجي.'
          : 'Sorry, an error occurred while processing the response.');

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: aiReply,
          timestamp: new Date().toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (err: unknown) {
      const error = err as Error;
      const locale = language === 'ar' ? 'ar-SA' : 'en-US';
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: 'ai',
          text:
            language === 'ar'
              ? `عذراً، تعذر الاتصال بمحرك الذكاء الاصطناعي: ${error?.message || 'يرجى التحقق من الاتصال بالشبكة'}.`
              : `Sorry, unable to connect to the AI engine: ${error?.message || 'Please verify network connection'}.`,
          timestamp: new Date().toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const getModeLabel = (mode: string) => {
    if (language === 'en') {
      switch (mode) {
        case 'analyze':
          return '🔍 Analyze my code and find potential bugs';
        case 'hint':
          return '💡 Give me a pedagogical hint to solve the exercise';
        case 'debug':
          return '🛠️ How do I fix this code step-by-step?';
        case 'explain':
          return '📖 Explain how this code works in plain English';
        default:
          return '';
      }
    }
    switch (mode) {
      case 'analyze':
        return '🔍 فحص الكود واكتشاف الأخطاء البرمجية';
      case 'hint':
        return '💡 أحتاج تلميحاً ذكياً لمساعدتي في الحل';
      case 'debug':
        return '🛠️ كيف أصلح الكود خطوة بخطوة؟';
      case 'explain':
        return '📖 اشرح لي طريقة عمل هذا الكود ببساطة';
      default:
        return '';
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-xl border border-[#C9DCE3] shadow-2xl overflow-hidden">
      {/* Top Navy Gradient Header */}
      <div className="bg-gradient-to-r from-[#102935] via-[#235367] to-[#235367] text-white p-4 flex items-center justify-between shadow-xs border-b-2 border-[#D4AF37]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#D4AF37] text-[#0F2630] flex items-center justify-center shadow-inner">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm flex items-center gap-2">
              {t('aiAssistantTitle')}
              <span className="text-[10px] bg-white/15 text-[#E5C158] px-1.5 py-0.5 rounded font-normal font-mono">
                AI Tutor
              </span>
            </h3>
            <p className="text-[11px] text-slate-200">{t('aiAssistantSub')}</p>
          </div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Quick Action Suggestion Buttons */}
      <div className="bg-[#F3F8FA] border-b border-[#C9DCE3] p-2.5 flex flex-wrap gap-1.5 select-none text-xs">
        <button
          onClick={() => sendQuery('analyze')}
          disabled={isLoading}
          className="px-2.5 py-1 rounded-full bg-white border border-[#D4AF37]/50 text-[#142F3A] hover:bg-[#D4AF37] hover:text-[#0F2630] transition-all font-medium flex items-center gap-1 cursor-pointer disabled:opacity-50"
        >
          <AlertTriangle className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>{t('actionAnalyzeErrors')}</span>
        </button>

        <button
          onClick={() => sendQuery('hint')}
          disabled={isLoading}
          className="px-2.5 py-1 rounded-full bg-white border border-[#235367]/30 text-[#235367] hover:bg-[#235367] hover:text-white transition-all font-medium flex items-center gap-1 cursor-pointer disabled:opacity-50"
        >
          <Lightbulb className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>{t('actionSmartHint')}</span>
        </button>

        <button
          onClick={() => sendQuery('debug')}
          disabled={isLoading}
          className="px-2.5 py-1 rounded-full bg-white border border-[#C9DCE3] text-[#142F3A] hover:bg-[#235367] hover:text-white transition-all font-medium flex items-center gap-1 cursor-pointer disabled:opacity-50"
        >
          <Wrench className="w-3.5 h-3.5" />
          <span>{t('actionDebugSteps')}</span>
        </button>

        <button
          onClick={() => sendQuery('explain')}
          disabled={isLoading}
          className="px-2.5 py-1 rounded-full bg-white border border-[#C9DCE3] text-[#142F3A] hover:bg-[#235367] hover:text-white transition-all font-medium flex items-center gap-1 cursor-pointer disabled:opacity-50"
        >
          <BookOpen className="w-3.5 h-3.5 text-[#2B657D]" />
          <span>{t('actionExplainConcept')}</span>
        </button>
      </div>

      {/* Chat Messages Body */}
      <div data-lenis-prevent className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F3F8FA]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 ${
              msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs ${
                msg.sender === 'user'
                  ? 'bg-[#235367] text-white'
                  : 'bg-[#D4AF37] text-[#0F2630]'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`max-w-[85%] rounded-2xl p-3.5 text-sm shadow-xs ${
                msg.sender === 'user'
                  ? 'bg-gradient-to-br from-[#13303D] to-[#235367] text-white rounded-tr-none'
                  : 'bg-white text-[#142F3A] border border-[#C9DCE3] rounded-tl-none'
              }`}
            >
              <div className="whitespace-pre-wrap leading-relaxed font-sans select-text text-start">
                {msg.text}
              </div>
              <div
                className={`flex items-center justify-between mt-2 pt-1 border-t text-[10px] ${
                  msg.sender === 'user' ? 'border-white/10 text-white/70' : 'border-[#E6EEF7] text-slate-400'
                }`}
              >
                <span>{msg.timestamp}</span>
                {msg.sender === 'ai' && (
                  <button
                    onClick={() => copyToClipboard(msg.text, msg.id)}
                    className="hover:text-[#235367] flex items-center gap-1 cursor-pointer"
                    title={t('copyReplyBtn')}
                  >
                    {copiedId === msg.id ? (
                      <Check className="w-3 h-3 text-emerald-600" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                    <span>{copiedId === msg.id ? t('copiedBadge') : t('copyReplyBtn')}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-[#D4AF37] text-[#0F2630] flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white border border-[#C9DCE3] rounded-2xl rounded-tl-none p-3 shadow-xs flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#235367] animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-[#235367] animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-[#235367] animate-bounce [animation-delay:0.4s]" />
              <span className="text-xs text-slate-500 font-medium mx-2">{t('aiThinkingMessage')}</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendQuery('chat');
        }}
        className="p-3 bg-white border-t border-[#C9DCE3] flex items-center gap-2"
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={t('aiInputPlaceholder')}
          disabled={isLoading}
          className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#C9DCE3] focus:outline-hidden focus:border-[#235367] text-sm text-[#142F3A] placeholder:text-slate-400"
        />
        <button
          type="submit"
          disabled={isLoading || !inputText.trim()}
          className="p-2.5 rounded-xl btn-gold disabled:opacity-40 transition-colors cursor-pointer"
          title={language === 'ar' ? 'إرسال' : 'Send'}
        >
          <Send className="w-4 h-4 rtl:rotate-180" />
        </button>
      </form>
    </div>
  );
};
