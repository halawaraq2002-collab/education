import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Play,
  RotateCcw,
  Monitor,
  Tablet,
  Smartphone,
  Terminal,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Copy,
  Columns,
  Rows,
  Maximize2,
  Wand2,
  Globe,
  RefreshCw,
} from 'lucide-react';

interface CodeEditorProps {
  initialCode: {
    html: string;
    css: string;
    js: string;
  };
  onCodeChange?: (code: { html: string; css: string; js: string }) => void;
  onAskAiWithCode?: (code: { html: string; css: string; js: string }) => void;
  lessonObjective?: string;
  lessonId?: string;
}

export interface NetworkLogItem {
  id: string;
  method: string;
  url: string;
  status: number;
  statusText: string;
  duration: number;
  type: 'fetch' | 'xhr';
  timestamp: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function highlightCodeHtml(source: string, lang: 'html' | 'css' | 'js'): string {
  const escaped = escapeHtml(source);
  if (!escaped) return '\n';

  if (lang === 'html') {
    return (
      escaped
        .replace(/(&lt;!--[\s\S]*?--&gt;)/g, '<span style="color:#6A9955">$1</span>')
        .replace(
          /(&lt;\/?)([a-zA-Z0-9-]+)([\s\S]*?)(\/?&gt;)/g,
          (_m, open, tag, attrs, close) => {
            const styledAttrs = String(attrs).replace(
              /([a-zA-Z0-9:-]+)(=)(&quot;[^&]*&quot;|"[^"]*"|'[^']*')/g,
              '<span style="color:#9CDCFE">$1</span><span style="color:#D4D4D4">$2</span><span style="color:#CE9178">$3</span>'
            );
            return `<span style="color:#808080">${open}</span><span style="color:#569CD6">${tag}</span>${styledAttrs}<span style="color:#808080">${close}</span>`;
          }
        ) + '\n'
    );
  }

  if (lang === 'css') {
    return (
      escaped
        .replace(/(\/\*[\s\S]*?\*\/)/g, '<span style="color:#6A9955">$1</span>')
        .replace(
          /^([^{}\n]+)(\{)/gm,
          '<span style="color:#D7BA7D">$1</span><span style="color:#D4D4D4">$2</span>'
        )
        .replace(
          /([a-zA-Z-]+)(\s*:\s*)([^;\n{}]+)(;?)/g,
          '<span style="color:#9CDCFE">$1</span>$2<span style="color:#CE9178">$3</span>$4'
        ) + '\n'
    );
  }

  // JavaScript highlighting
  return (
    escaped
      .replace(/(\/\/[^\n]*)/g, '<span style="color:#6A9955">$1</span>')
      .replace(/(\/\*[\s\S]*?\*\/)/g, '<span style="color:#6A9955">$1</span>')
      .replace(/(`[^`]*`|"[^"]*"|'[^']*')/g, '<span style="color:#CE9178">$1</span>')
      .replace(
        /\b(const|let|var|function|return|if|else|for|while|async|await|try|catch|new|class|import|export|from|true|false|null|undefined)\b/g,
        '<span style="color:#C586C0">$1</span>'
      )
      .replace(
        /\b(document|window|console|Math|Array|Object|Promise|fetch|JSON)\b/g,
        '<span style="color:#4EC9B0">$1</span>'
      )
      .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span style="color:#B5CEA8">$1</span>') + '\n'
  );
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  initialCode,
  onCodeChange,
  onAskAiWithCode,
  lessonId,
}) => {
  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'js'>('html');
  const [code, setCode] = useState(initialCode);
  const [srcDoc, setSrcDoc] = useState('');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [splitOrientation, setSplitOrientation] = useState<'horizontal' | 'vertical'>('horizontal');
  const [consoleLogs, setConsoleLogs] = useState<
    Array<{ type: 'log' | 'error' | 'warn'; text: string; time: string }>
  >([]);
  const [networkLogs, setNetworkLogs] = useState<NetworkLogItem[]>([]);
  const [activeBottomTab, setActiveBottomTab] = useState<'console' | 'network'>('console');
  const [isConsoleOpen, setIsConsoleOpen] = useState(true);
  const [copied, setCopied] = useState(false);
  const [lastRunTime, setLastRunTime] = useState<string>('');
  const [runSuccessToast, setRunSuccessToast] = useState<string>('');
  const [promptInput, setPromptInput] = useState<string>('');
  const [isGeneratingCode, setIsGeneratingCode] = useState<boolean>(false);
  const [isSendingRequest, setIsSendingRequest] = useState<boolean>(false);
  const [isEditorFocused, setIsEditorFocused] = useState<boolean>(false);

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightPreRef = useRef<HTMLPreElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);
  const autoRunTimerRef = useRef<number | null>(null);

  // Sync saved code or initialCode when lesson changes
  useEffect(() => {
    const storageKey = `academic_editor_saved_${lessonId || 'default'}`;
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (
          parsed &&
          typeof parsed.html === 'string' &&
          typeof parsed.css === 'string' &&
          typeof parsed.js === 'string'
        ) {
          setCode(parsed);
          updatePreview(parsed);
          return;
        }
      }
    } catch (e) {
      console.error('Failed to parse localStorage code:', e);
    }
    setCode(initialCode);
    updatePreview(initialCode);
  }, [initialCode, lessonId]);

  // Listen to messages from the sandbox iframe (console + real network requests)
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (!event.data) return;

      if (event.data.source === 'academic-iframe-console') {
        const now = new Date().toLocaleTimeString('ar-SA', { hour12: false });
        setConsoleLogs((prev) => [
          ...prev,
          {
            type: event.data.type || 'log',
            text: String(event.data.message),
            time: now,
          },
        ]);
      } else if (event.data.source === 'academic-iframe-network' && event.data.event) {
        setNetworkLogs((prev) => [event.data.event, ...prev.slice(0, 49)]);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const updatePreview = (currentCode = code) => {
    const combinedDoc = `
      <!DOCTYPE html>
      <html lang="ar" dir="rtl">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <style>
            ${currentCode.css}
          </style>
          <script>
            (function() {
              const origLog = console.log;
              const origError = console.error;
              const origWarn = console.warn;

              console.log = function(...args) {
                origLog.apply(console, args);
                window.parent.postMessage({
                  source: 'academic-iframe-console',
                  type: 'log',
                  message: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')
                }, '*');
              };

              console.error = function(...args) {
                origError.apply(console, args);
                window.parent.postMessage({
                  source: 'academic-iframe-console',
                  type: 'error',
                  message: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')
                }, '*');
              };

              console.warn = function(...args) {
                origWarn.apply(console, args);
                window.parent.postMessage({
                  source: 'academic-iframe-console',
                  type: 'warn',
                  message: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')
                }, '*');
              };

              window.alert = function(msg) {
                origLog.apply(console, ['[تنبيه]: ' + msg]);
                window.parent.postMessage({
                  source: 'academic-iframe-console',
                  type: 'log',
                  message: '🔔 [تنبيه النافذة]: ' + msg
                }, '*');
              };

              window.onerror = function(message, source, lineno) {
                window.parent.postMessage({
                  source: 'academic-iframe-console',
                  type: 'error',
                  message: 'خطأ برمجي (سطر ' + lineno + '): ' + message
                }, '*');
                return false;
              };

              const origFetch = window.fetch;
              window.fetch = async function(...args) {
                const startTime = performance.now();
                const url = typeof args[0] === 'string' ? args[0] : (args[0]?.url || 'unknown');
                const options = args[1] || {};
                const method = (options.method || 'GET').toUpperCase();

                try {
                  const res = await origFetch.apply(window, args);
                  const duration = Math.round(performance.now() - startTime);
                  window.parent.postMessage({
                    source: 'academic-iframe-network',
                    event: {
                      id: 'net-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
                      method,
                      url,
                      status: res.status,
                      statusText: res.statusText || (res.status === 200 ? 'OK' : 'Response'),
                      duration: duration || 15,
                      type: 'fetch',
                      timestamp: new Date().toLocaleTimeString('ar-SA', { hour12: false })
                    }
                  }, '*');
                  return res;
                } catch(err) {
                  const duration = Math.round(performance.now() - startTime);
                  window.parent.postMessage({
                    source: 'academic-iframe-network',
                    event: {
                      id: 'net-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
                      method,
                      url,
                      status: 0,
                      statusText: err?.message || 'Network Error',
                      duration: duration || 20,
                      type: 'fetch',
                      timestamp: new Date().toLocaleTimeString('ar-SA', { hour12: false })
                    }
                  }, '*');
                  throw err;
                }
              };

              const origXHROpen = XMLHttpRequest.prototype.open;
              const origXHRSend = XMLHttpRequest.prototype.send;
              XMLHttpRequest.prototype.open = function(method, url) {
                this._method = method;
                this._url = url;
                this._startTime = performance.now();
                return origXHROpen.apply(this, arguments);
              };
              XMLHttpRequest.prototype.send = function() {
                this.addEventListener('loadend', () => {
                  const duration = Math.round(performance.now() - (this._startTime || performance.now()));
                  window.parent.postMessage({
                    source: 'academic-iframe-network',
                    event: {
                      id: 'net-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
                      method: (this._method || 'GET').toUpperCase(),
                      url: this._url,
                      status: this.status,
                      statusText: this.statusText || (this.status >= 200 && this.status < 300 ? 'OK' : 'Done'),
                      duration: duration || 12,
                      type: 'xhr',
                      timestamp: new Date().toLocaleTimeString('ar-SA', { hour12: false })
                    }
                  }, '*');
                });
                return origXHRSend.apply(this, arguments);
              };
            })();
          </script>
        </head>
        <body>
          ${currentCode.html}
          <script>
            try {
              ${currentCode.js}
            } catch(e) {
              console.error('خطأ تنفيذي في JavaScript:', e.message);
            }
          </script>
        </body>
      </html>
    `;
    setSrcDoc(combinedDoc);
    setLastRunTime(new Date().toLocaleTimeString('ar-SA'));
  };

  const handleRunCode = () => {
    setConsoleLogs([]);
    updatePreview(code);
    setRunSuccessToast('تم تشغيل الكود وتحديث شاشة المعاينة الحية بنجاح');
    setTimeout(() => setRunSuccessToast(''), 3000);
  };

  // Keyboard shortcut Ctrl+Enter or Cmd+Enter to execute code
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleRunCode();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [code]);

  const handleResetCode = () => {
    const storageKey = `academic_editor_saved_${lessonId || 'default'}`;
    try {
      localStorage.removeItem(storageKey);
    } catch {}
    setCode(initialCode);
    setConsoleLogs([]);
    setNetworkLogs([]);
    updatePreview(initialCode);
    if (onCodeChange) onCodeChange(initialCode);
    setRunSuccessToast('تمت إعادة ضبط الأكواد إلى الحالة الافتراضية');
    setTimeout(() => setRunSuccessToast(''), 3000);
  };

  const applyCodeUpdate = (val: string) => {
    const updated = { ...code, [activeTab]: val };
    setCode(updated);
    if (onCodeChange) onCodeChange(updated);

    const storageKey = `academic_editor_saved_${lessonId || 'default'}`;
    try {
      localStorage.setItem(storageKey, JSON.stringify(updated));
    } catch {}

    // Live auto-refresh preview softly after short pause while typing
    if (autoRunTimerRef.current) {
      window.clearTimeout(autoRunTimerRef.current);
    }
    autoRunTimerRef.current = window.setTimeout(() => {
      updatePreview(updated);
    }, 450);
  };

  const handleTextareaKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const value = target.value;
      const nextValue = value.substring(0, start) + '  ' + value.substring(end);
      applyCodeUpdate(nextValue);
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = start + 2;
          textareaRef.current.selectionEnd = start + 2;
        }
      });
    }
  };

  const syncScroll = () => {
    const ta = textareaRef.current;
    if (!ta) return;
    if (highlightPreRef.current) {
      highlightPreRef.current.scrollTop = ta.scrollTop;
      highlightPreRef.current.scrollLeft = ta.scrollLeft;
    }
    if (gutterRef.current) {
      gutterRef.current.scrollTop = ta.scrollTop;
    }
  };

  const focusEditor = () => {
    textareaRef.current?.focus();
  };

  const handleGenerateCode = async (promptText: string) => {
    if (!promptText.trim() || isGeneratingCode) return;
    setIsGeneratingCode(true);
    setRunSuccessToast('جاري استدعاء الذكاء الاصطناعي وبناء الأكواد...');

    try {
      const res = await fetch('/api/ai/generate-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: promptText,
          currentCode: code,
          action: 'generate',
          language: 'ar',
        }),
      });

      const data = await res.json();
      if (data.html !== undefined && data.css !== undefined && data.js !== undefined) {
        const newCode = {
          html: data.html,
          css: data.css,
          js: data.js,
        };
        setCode(newCode);
        updatePreview(newCode);
        if (onCodeChange) onCodeChange(newCode);

        const storageKey = `academic_editor_saved_${lessonId || 'default'}`;
        try {
          localStorage.setItem(storageKey, JSON.stringify(newCode));
        } catch {}

        setRunSuccessToast(`تم توليد وتطبيق: "${data.title || 'الواجهة'}" بنجاح`);
        setTimeout(() => setRunSuccessToast(''), 4000);

        setConsoleLogs((prev) => [
          ...prev,
          {
            type: 'log',
            text: `[توليد ذكاء اصطناعي]: ${data.explanation || 'تم توليد وتطبيق الأكواد في المحرر بنجاح.'}`,
            time: new Date().toLocaleTimeString('ar-SA', { hour12: false }),
          },
        ]);
        setPromptInput('');
      } else {
        throw new Error(data.error || 'استجابة غير صالحة من محرك الذكاء الاصطناعي');
      }
    } catch (err: any) {
      setConsoleLogs((prev) => [
        ...prev,
        {
          type: 'error',
          text: `[خطأ في توليد الكود]: ${err?.message || 'تعذر الاتصال بالخادم'}`,
          time: new Date().toLocaleTimeString('ar-SA', { hour12: false }),
        },
      ]);
      setRunSuccessToast('عذراً، حدث خطأ أثناء توليد الكود.');
      setTimeout(() => setRunSuccessToast(''), 3000);
    } finally {
      setIsGeneratingCode(false);
    }
  };

  const handleSendTestRequest = async () => {
    setIsSendingRequest(true);
    try {
      const startTime = performance.now();
      const res = await fetch('/api/mock/courses');
      const data = await res.json();
      const duration = Math.round(performance.now() - startTime);

      setNetworkLogs((prev) => [
        {
          id: 'req-' + Date.now(),
          method: 'GET',
          url: '/api/mock/courses',
          status: res.status,
          statusText: 'OK',
          duration,
          type: 'fetch',
          timestamp: new Date().toLocaleTimeString('ar-SA', { hour12: false }),
        },
        ...prev,
      ]);

      setConsoleLogs((prev) => [
        ...prev,
        {
          type: 'log',
          text: `[طلب شبكة حقيقي 200 OK]: تم استلام ${data.length} مقررات من خادم /api/mock/courses بنجاح.`,
          time: new Date().toLocaleTimeString('ar-SA', { hour12: false }),
        },
      ]);

      setActiveBottomTab('network');
      setIsConsoleOpen(true);
      setRunSuccessToast('تم إرسال طلب الشبكة وتوثيقه في السجل');
      setTimeout(() => setRunSuccessToast(''), 3000);
    } catch (err: any) {
      setConsoleLogs((prev) => [
        ...prev,
        {
          type: 'error',
          text: `فشل طلب الشبكة: ${err?.message || 'Network Error'}`,
          time: new Date().toLocaleTimeString('ar-SA', { hour12: false }),
        },
      ]);
    } finally {
      setIsSendingRequest(false);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getDeviceWidthClass = () => {
    switch (previewDevice) {
      case 'mobile':
        return 'w-[375px] max-w-full';
      case 'tablet':
        return 'w-[768px] max-w-full';
      case 'desktop':
      default:
        return 'w-full';
    }
  };

  const currentSource = code[activeTab] || '';
  const lineCount = Math.max(1, currentSource.split('\n').length);
  const highlightedHtml = useMemo(
    () => highlightCodeHtml(currentSource, activeTab),
    [currentSource, activeTab]
  );

  return (
    <div className="flex flex-col h-full bg-[#0D222B] text-slate-200 rounded-xl overflow-hidden border border-[#235367] shadow-xl">
      {/* Top IDE Toolbar */}
      <div className="bg-gradient-to-r from-[#091820] via-[#122E3B] to-[#235367] border-b border-[#235367] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 select-none shrink-0">
        {/* Editor Tabs */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setActiveTab('html');
              requestAnimationFrame(focusEditor);
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'html'
                ? 'bg-[#2B657D] text-white border border-[#D4AF37]/50 shadow-sm'
                : 'bg-[#112C38] text-slate-300 hover:text-white hover:bg-[#1B4354]'
            }`}
          >
            <span className="text-[#e34c26] font-mono">&lt;/&gt;</span>
            <span>index.html</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('css');
              requestAnimationFrame(focusEditor);
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'css'
                ? 'bg-[#2B657D] text-white border border-[#D4AF37]/50 shadow-sm'
                : 'bg-[#112C38] text-slate-300 hover:text-white hover:bg-[#1B4354]'
            }`}
          >
            <span className="text-[#60A5FA] font-mono">#</span>
            <span>style.css</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('js');
              requestAnimationFrame(focusEditor);
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'js'
                ? 'bg-[#2B657D] text-white border border-[#D4AF37]/50 shadow-sm'
                : 'bg-[#112C38] text-slate-300 hover:text-white hover:bg-[#1B4354]'
            }`}
          >
            <span className="text-[#f7df1e] font-mono">JS</span>
            <span>main.js</span>
          </button>
        </div>

        {/* Center / Actions */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={handleRunCode}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg btn-gold text-xs cursor-pointer"
            title="تشغيل الكود وتحديث المعاينة الحية فورياً (Ctrl + Enter)"
          >
            <Play className="w-3.5 h-3.5 fill-[#0F2630]" />
            <span>تشغيل الكود</span>
          </button>

          <button
            type="button"
            onClick={handleSendTestRequest}
            disabled={isSendingRequest}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#112C38] hover:bg-[#1B4354] text-[#E5C158] text-xs font-bold border border-[#D4AF37]/30 cursor-pointer active:scale-95 transition-all disabled:opacity-50"
            title="إرسال طلب شبكة حقيقي وفحص الاستجابة في سجل الشبكة"
          >
            {isSendingRequest ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Globe className="w-3.5 h-3.5" />
            )}
            <span>إرسال طلب</span>
          </button>

          <button
            type="button"
            onClick={handleResetCode}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#112C38] hover:bg-[#1B4354] text-slate-300 text-xs font-medium cursor-pointer transition-colors"
            title="إعادة ضبط الأكواد الافتراضية"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">إعادة ضبط</span>
          </button>

          {onAskAiWithCode && (
            <button
              type="button"
              onClick={() => onAskAiWithCode(code)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1B4354] hover:bg-[#235367] text-[#E5C158] border border-[#D4AF37]/40 text-xs font-bold shadow-sm cursor-pointer transition-all"
              title="فحص الكود واكتشاف الأخطاء بالذكاء الاصطناعي"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>مساعد الذكاء الاصطناعي</span>
            </button>
          )}
        </div>

        {/* Right Preview Controls */}
        <div className="flex items-center gap-2 text-xs">
          <div className="flex items-center bg-[#112C38] rounded-lg p-0.5 border border-[#235367]">
            <button
              type="button"
              onClick={() => setPreviewDevice('desktop')}
              className={`p-1 rounded cursor-pointer ${
                previewDevice === 'desktop'
                  ? 'bg-[#D4AF37] text-[#0F2630]'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="شاشة حاسوب كاملة"
            >
              <Monitor className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setPreviewDevice('tablet')}
              className={`p-1 rounded cursor-pointer ${
                previewDevice === 'tablet'
                  ? 'bg-[#D4AF37] text-[#0F2630]'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="جهاز لوحي (768px)"
            >
              <Tablet className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setPreviewDevice('mobile')}
              className={`p-1 rounded cursor-pointer ${
                previewDevice === 'mobile'
                  ? 'bg-[#D4AF37] text-[#0F2630]'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="هاتف ذكي (375px)"
            >
              <Smartphone className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="hidden sm:flex items-center bg-[#112C38] rounded-lg p-0.5 border border-[#235367]">
            <button
              type="button"
              onClick={() => setSplitOrientation('horizontal')}
              className={`p-1 rounded cursor-pointer ${
                splitOrientation === 'horizontal'
                  ? 'bg-[#2B657D] text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="تقسيم جانبي"
            >
              <Columns className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setSplitOrientation('vertical')}
              className={`p-1 rounded cursor-pointer ${
                splitOrientation === 'vertical'
                  ? 'bg-[#2B657D] text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="تقسيم رأسي"
            >
              <Rows className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopyCode}
            className="p-1.5 rounded-lg bg-[#112C38] hover:bg-[#1B4354] text-slate-300 hover:text-white transition-colors cursor-pointer"
            title="نسخ الكود الحالي"
          >
            {copied ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Natural Language Prompt to Code Bar */}
      <div className="bg-[#0B1E26] border-b border-[#1B4354] px-4 py-2.5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5 shrink-0">
        <div className="flex-1 flex items-center gap-2 bg-[#091820] border border-[#235367] focus-within:border-[#D4AF37] rounded-lg px-3 py-1.5 transition-colors">
          <Wand2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
          <input
            type="text"
            value={promptInput}
            onChange={(e) => setPromptInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleGenerateCode(promptInput);
              }
            }}
            placeholder="اكتب تعليمة برمجية بلغة طبيعية (مثال: أنشئ صفحة تسجيل دخول تحتوي على اسم مستخدم وكلمة مرور وزر تسجيل)..."
            className="w-full bg-transparent border-0 text-xs text-slate-200 placeholder-slate-400 focus:outline-none"
            disabled={isGeneratingCode}
          />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleGenerateCode(promptInput)}
            disabled={!promptInput.trim() || isGeneratingCode}
            className="flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-lg btn-gold text-xs cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGeneratingCode ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Sparkles className="w-3.5 h-3.5" />
            )}
            <span>{isGeneratingCode ? 'جاري البناء...' : 'توليد وتطبيق الكود'}</span>
          </button>
        </div>
      </div>

      {/* Quick prompt chips bar */}
      <div className="bg-[#0C212A] border-b border-[#1B4354] px-4 py-1.5 flex items-center gap-2 overflow-x-auto text-[11px] text-slate-400 scrollbar-none shrink-0">
        <span className="text-slate-400 shrink-0 font-medium">أمثلة سريعة:</span>
        <button
          type="button"
          onClick={() =>
            handleGenerateCode(
              'أنشئ صفحة تسجيل دخول عصرية تحتوي على اسم مستخدم وكلمة مرور وزر دخول وتنسيق متجاوب'
            )
          }
          disabled={isGeneratingCode}
          className="px-2.5 py-0.5 rounded-full bg-[#112C38] hover:bg-[#1B4354] hover:text-white text-slate-200 border border-[#235367] cursor-pointer shrink-0 transition-colors"
        >
          🔐 صفحة تسجيل دخول
        </button>
        <button
          type="button"
          onClick={() =>
            handleGenerateCode(
              'أنشئ بطاقة منتج متجر إلكتروني مع صورة وسعر وزر إضافة للسلة وتقييم نجوم'
            )
          }
          disabled={isGeneratingCode}
          className="px-2.5 py-0.5 rounded-full bg-[#112C38] hover:bg-[#1B4354] hover:text-white text-slate-200 border border-[#235367] cursor-pointer shrink-0 transition-colors"
        >
          🛒 بطاقة منتج متجر
        </button>
        <button
          type="button"
          onClick={() =>
            handleGenerateCode(
              'أنشئ قائمة مهام تفاعلية To-Do List مع إمكانية إضافة مهمة وحذفها وتعليمها كمكتملة'
            )
          }
          disabled={isGeneratingCode}
          className="px-2.5 py-0.5 rounded-full bg-[#112C38] hover:bg-[#1B4354] hover:text-white text-slate-200 border border-[#235367] cursor-pointer shrink-0 transition-colors"
        >
          📝 قائمة مهام ToDo
        </button>
        <button
          type="button"
          onClick={() =>
            handleGenerateCode(
              'أنشئ مؤقت زمني وعداد رقمي تفاعلي مع أزرار تشغيل وإيقاف وإعادة تصفير'
            )
          }
          disabled={isGeneratingCode}
          className="px-2.5 py-0.5 rounded-full bg-[#112C38] hover:bg-[#1B4354] hover:text-white text-slate-200 border border-[#235367] cursor-pointer shrink-0 transition-colors"
        >
          ⏱️ مؤقت وعداد تفاعلي
        </button>
        <button
          type="button"
          onClick={() =>
            handleGenerateCode(
              'أنشئ تطبيق استعلام وعرض بيانات يجلب المقررات عبر fetch من الرابط /api/mock/courses ويعرضها في شبكة بطاقات'
            )
          }
          disabled={isGeneratingCode}
          className="px-2.5 py-0.5 rounded-full bg-[#112C38] hover:bg-[#1B4354] hover:text-white text-slate-200 border border-[#235367] cursor-pointer shrink-0 transition-colors"
        >
          🌐 تطبيق جلب بيانات API
        </button>
      </div>

      {/* Main Workspace (Split View) */}
      <div
        className={`flex-1 flex ${
          splitOrientation === 'vertical' ? 'flex-col' : 'flex-col lg:flex-row'
        } overflow-hidden min-h-[420px]`}
      >
        {/* Instant-Ready Zero-CDN Syntax-Highlighted Interactive Code Editor */}
        <div
          data-lenis-prevent
          onClick={focusEditor}
          className={`flex flex-col ${
            splitOrientation === 'vertical'
              ? 'h-1/2 min-h-[220px]'
              : 'h-1/2 lg:h-full w-full lg:w-1/2 min-h-[240px]'
          } border-b lg:border-b-0 lg:border-l bg-[#0A1920] cursor-text transition-colors ${
            isEditorFocused ? 'border-[#D4AF37]' : 'border-[#1B4354]'
          }`}
        >
          {/* Mini Status Bar */}
          <div className="px-3 py-1 bg-[#08151B] border-b border-[#163644] flex items-center justify-between text-[11px] text-slate-400 select-none shrink-0">
            <span className="font-mono text-[#E5C158]">
              {activeTab === 'html' ? 'HTML5' : activeTab === 'css' ? 'CSS3' : 'JavaScript ES6'}
            </span>
            <span className="tabular-nums">{lineCount} أسطر · حفظ تلقائي مفعّل</span>
          </div>

          <div className="flex-1 flex relative overflow-hidden" dir="ltr">
            {/* Synchronized Line Numbers Gutter */}
            <div
              ref={gutterRef}
              aria-hidden="true"
              className="w-12 py-3 px-2 bg-[#08151B] border-r border-[#163644] text-right font-mono text-[13px] leading-[22px] text-slate-500 select-none overflow-hidden shrink-0 tabular-nums"
            >
              {Array.from({ length: lineCount }, (_, idx) => (
                <div key={idx}>{idx + 1}</div>
              ))}
            </div>

            {/* Layered Syntax Highlight + Real Editable Textarea */}
            <div className="flex-1 relative overflow-hidden">
              <pre
                ref={highlightPreRef}
                aria-hidden="true"
                className="absolute inset-0 m-0 p-3 font-mono text-[14px] leading-[22px] whitespace-pre overflow-hidden pointer-events-none text-slate-100"
                style={{ tabSize: 2, fontFeatureSettings: '"liga" 0' }}
                dangerouslySetInnerHTML={{ __html: highlightedHtml }}
              />
              <textarea
                ref={textareaRef}
                value={currentSource}
                onChange={(e) => applyCodeUpdate(e.target.value)}
                onKeyDown={handleTextareaKeyDown}
                onScroll={syncScroll}
                onFocus={() => setIsEditorFocused(true)}
                onBlur={() => setIsEditorFocused(false)}
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
                autoCorrect="off"
                wrap="off"
                aria-label={`Code editor for ${activeTab}`}
                className="relative z-10 w-full h-full m-0 p-3 font-mono text-[14px] leading-[22px] bg-transparent text-transparent caret-[#E5C158] resize-none border-0 outline-hidden overflow-auto selection:bg-[#235367]/70"
                style={{ tabSize: 2, fontFeatureSettings: '"liga" 0' }}
              />
            </div>
          </div>
        </div>

        {/* Right/Bottom: Preview & Console/Network Panel */}
        <div
          className={`flex flex-col ${
            splitOrientation === 'vertical'
              ? 'h-1/2 min-h-[220px]'
              : 'h-1/2 lg:h-full w-full lg:w-1/2 min-h-[240px]'
          } bg-[#091820]`}
        >
          {/* Preview Bar Header */}
          <div className="bg-[#0B1E26] border-b border-[#1B4354] px-4 py-2 flex items-center justify-between text-xs text-slate-400 shrink-0">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-200">المعاينة الحية (Live Preview)</span>
              {lastRunTime && (
                <span className="text-[11px] text-slate-400">آخر تحديث: {lastRunTime}</span>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setActiveBottomTab('console');
                  setIsConsoleOpen(true);
                }}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                  isConsoleOpen && activeBottomTab === 'console'
                    ? 'bg-[#2B657D] text-white shadow-xs'
                    : 'bg-[#112C38] text-slate-300 hover:text-white'
                }`}
                title="عرض مخرجات الكونسول وسجل الأخطاء"
              >
                <Terminal className="w-3 h-3" />
                <span>الكونسول ({consoleLogs.length})</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveBottomTab('network');
                  setIsConsoleOpen(true);
                }}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                  isConsoleOpen && activeBottomTab === 'network'
                    ? 'bg-[#2B657D] text-white shadow-xs'
                    : 'bg-[#112C38] text-slate-300 hover:text-white'
                }`}
                title="عرض سجل أحداث الشبكة وطلبات HTTP"
              >
                <Globe className="w-3 h-3 text-[#D4AF37]" />
                <span>سجل الشبكة ({networkLogs.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setIsConsoleOpen(!isConsoleOpen)}
                className="p-1 rounded bg-[#112C38] hover:bg-[#1B4354] text-slate-300 hover:text-white transition-colors cursor-pointer"
                title={isConsoleOpen ? 'إخفاء اللوحة السفلية' : 'إظهار اللوحة السفلية'}
              >
                <Maximize2 className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Iframe Preview Container */}
          <div
            data-lenis-prevent
            className="flex-1 bg-white overflow-auto flex justify-center items-start p-2 relative"
          >
            {runSuccessToast && (
              <div className="absolute top-4 z-20 bg-[#235367] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg flex items-center gap-2 border border-[#D4AF37]/60">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                <span>{runSuccessToast}</span>
              </div>
            )}
            <iframe
              ref={iframeRef}
              srcDoc={srcDoc}
              title="Live Preview"
              sandbox="allow-scripts allow-modals allow-same-origin allow-forms allow-popups"
              className={`h-full border-0 bg-white transition-all shadow-md ${getDeviceWidthClass()}`}
            />
          </div>

          {/* Bottom Drawer: Console & Network Events */}
          {isConsoleOpen && (
            <div className="h-40 sm:h-44 bg-[#08151B] border-t border-[#1B4354] flex flex-col text-xs font-mono shrink-0">
              {/* Drawer Tab Headers */}
              <div className="bg-[#0B1E26] px-3 py-1.5 border-b border-[#1B4354] flex items-center justify-between text-[11px] text-slate-400">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveBottomTab('console')}
                    className={`flex items-center gap-1.5 font-sans font-bold cursor-pointer transition-colors ${
                      activeBottomTab === 'console'
                        ? 'text-white border-b-2 border-[#D4AF37] pb-0.5'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Terminal className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>مخرجات الكونسول والأخطاء ({consoleLogs.length})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveBottomTab('network')}
                    className={`flex items-center gap-1.5 font-sans font-bold cursor-pointer transition-colors ${
                      activeBottomTab === 'network'
                        ? 'text-white border-b-2 border-[#D4AF37] pb-0.5'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Globe className="w-3.5 h-3.5 text-sky-400" />
                    <span>سجل أحداث الشبكة وطلبات HTTP ({networkLogs.length})</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {activeBottomTab === 'network' && (
                    <button
                      type="button"
                      onClick={handleSendTestRequest}
                      disabled={isSendingRequest}
                      className="text-[#E5C158] hover:text-amber-200 font-sans text-[11px] font-bold flex items-center gap-1 cursor-pointer bg-[#112C38] px-2 py-0.5 rounded border border-[#D4AF37]/30"
                    >
                      <RefreshCw
                        className={`w-3 h-3 ${isSendingRequest ? 'animate-spin' : ''}`}
                      />
                      <span>تجربة طلب حقيقي</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      if (activeBottomTab === 'console') setConsoleLogs([]);
                      else setNetworkLogs([]);
                    }}
                    className="hover:text-white text-slate-400 font-sans cursor-pointer text-[11px]"
                  >
                    مسح السجل
                  </button>
                </div>
              </div>

              {/* Drawer Content */}
              <div
                data-lenis-prevent
                className="flex-1 overflow-y-auto p-2.5 space-y-1.5 text-left"
                dir="ltr"
              >
                {activeBottomTab === 'console' ? (
                  consoleLogs.length === 0 ? (
                    <div className="text-slate-400 italic text-[11px] text-center pt-4 font-sans" dir="rtl">
                      لا توجد رسائل أخطاء أو مخرجات. اكتب الكود مباشرة وشاهده يتحدث تلقائياً أو اضغط "تشغيل الكود".
                    </div>
                  ) : (
                    consoleLogs.map((log, index) => (
                      <div
                        key={index}
                        className={`flex items-start gap-2 py-0.5 text-xs ${
                          log.type === 'error'
                            ? 'text-red-400 bg-red-950/20 px-1 rounded'
                            : log.type === 'warn'
                            ? 'text-yellow-400'
                            : 'text-slate-300'
                        }`}
                      >
                        <span className="text-slate-500 text-[10px] select-none font-mono">
                          [{log.time}]
                        </span>
                        {log.type === 'error' && (
                          <AlertCircle className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                        )}
                        <span className="break-all">{log.text}</span>
                      </div>
                    ))
                  )
                ) : networkLogs.length === 0 ? (
                  <div className="text-slate-400 italic text-[11px] text-center pt-4 font-sans" dir="rtl">
                    لم يتم تسجيل أي طلبات شبكة بعد. استخدم دالة <code className="text-[#D4AF37]">fetch()</code> أو{' '}
                    <code className="text-[#D4AF37]">XMLHttpRequest</code> داخل كود JavaScript، أو اضغط زر "إرسال طلب".
                  </div>
                ) : (
                  <div className="space-y-1">
                    <div className="grid grid-cols-12 text-[10px] text-slate-400 uppercase tracking-wider pb-1 border-b border-[#1B4354] font-sans font-bold">
                      <span className="col-span-2">Method</span>
                      <span className="col-span-2">Status</span>
                      <span className="col-span-4">URL</span>
                      <span className="col-span-2">Time</span>
                      <span className="col-span-2 text-right">Timestamp</span>
                    </div>
                    {networkLogs.map((item) => (
                      <div
                        key={item.id}
                        className="grid grid-cols-12 items-center text-xs py-1 px-1 rounded hover:bg-[#112C38] transition-colors font-mono"
                      >
                        <span className="col-span-2">
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              item.method === 'GET'
                                ? 'bg-blue-900/60 text-blue-300'
                                : item.method === 'POST'
                                ? 'bg-emerald-900/60 text-emerald-300'
                                : 'bg-purple-900/60 text-purple-300'
                            }`}
                          >
                            {item.method}
                          </span>
                        </span>

                        <span className="col-span-2">
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              item.status >= 200 && item.status < 300
                                ? 'bg-sky-950 text-sky-300 border border-sky-800/40'
                                : 'bg-red-950 text-red-400 border border-red-800/40'
                            }`}
                          >
                            {item.status || 'ERR'} {item.statusText}
                          </span>
                        </span>

                        <span className="col-span-4 truncate text-slate-200" title={item.url}>
                          {item.url}
                        </span>

                        <span className="col-span-2 text-slate-400 text-[11px]">
                          {item.duration} ms ({item.type})
                        </span>

                        <span className="col-span-2 text-right text-slate-500 text-[10px]">
                          {item.timestamp}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
