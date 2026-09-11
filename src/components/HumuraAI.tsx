import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Flame,
  X,
  Send,
  RotateCcw,
  Phone,
  MessageCircle,
  Mail,
  ShieldCheck,
  CheckCheck,
  Hospital,
  ChevronDown,
  ChevronLeft,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { ChatMessage } from "../types";
import { generateHumuraReply, generateIntelligentFallback } from "../services/humuraEngine";

export const HumuraAI: React.FC = () => {
  const { language, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showHotlineMenu, setShowHotlineMenu] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isCrisisTrigger = (text: string) => {
    const str = text.toLowerCase();
    return (
      str.includes("suicide") ||
      str.includes("die") ||
      str.includes("kill") ||
      str.includes("overdose") ||
      str.includes("emergency") ||
      str.includes("hospital") ||
      str.includes("ibitaro") ||
      str.includes("detox") ||
      str.includes("sevrage") ||
      str.includes("tremor") ||
      str.includes("trembling") ||
      str.includes("withdrawal") ||
      str.includes("danger") ||
      str.includes("trapped") ||
      str.includes("urgent") ||
      str.includes("ubutabazi") ||
      str.includes("ndera") ||
      str.includes("chuk") ||
      str.includes("call") ||
      str.includes("phone") ||
      str.includes("contact")
    );
  };

  const renderMessageContent = (content: string, isUser: boolean) => {
    const paragraphs = content.split(/\n\n+/);

    return (
      <div className="space-y-2">
        {paragraphs.map((paragraph, pIdx) => {
          const lines = paragraph.split("\n");
          return (
            <div key={pIdx} className="space-y-1">
              {lines.map((line, lIdx) => {
                const trimmed = line.trim();
                if (!trimmed) return null;

                // Parse bold segments (**text**)
                const parts = line.split(/(\*\*.*?\*\*)/g);
                const renderedParts = parts.map((part, partIdx) => {
                  if (part.startsWith("**") && part.endsWith("**")) {
                    return (
                      <strong
                        key={partIdx}
                        className={isUser ? "font-bold text-white" : "font-bold text-gray-950 dark:text-white"}
                      >
                        {part.slice(2, -2)}
                      </strong>
                    );
                  }
                  return part;
                });

                // Bullet point
                if (/^[\*\-]\s+/.test(trimmed)) {
                  return (
                    <div key={lIdx} className="flex items-start gap-1.5 pl-1.5">
                      <span className={isUser ? "text-white/70 select-none" : "text-gray-400 select-none"}>•</span>
                      <span className="flex-1">{renderedParts}</span>
                    </div>
                  );
                }

                // Numbered list
                const numMatch = trimmed.match(/^(\d+[\.\)])\s+/);
                if (numMatch) {
                  return (
                    <div key={lIdx} className="flex items-start gap-1.5 pl-1.5">
                      <span className={isUser ? "font-bold text-white/90 select-none" : "font-bold text-[#2b5278] dark:text-[#64b5f6] select-none text-xs mt-0.5"}>
                        {numMatch[1]}
                      </span>
                      <span className="flex-1">{renderedParts}</span>
                    </div>
                  );
                }

                return (
                  <div key={lIdx} className="leading-relaxed">
                    {renderedParts}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    );
  };

  const initialGreeting = t.humura.welcomeMsg;

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-1",
      sender: "humura",
      text: initialGreeting,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);

  // When language switches, re-seed the greeting if only the initial message is present
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length <= 1) {
        return [
          {
            id: "welcome-1",
            sender: "humura",
            text: initialGreeting,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
        ];
      }
      return prev;
    });
  }, [language, initialGreeting]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [messages, isOpen]);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-humura-ai", handleOpen);

    if (
      typeof window !== "undefined" &&
      (window.location.hash === "#humura" ||
        window.location.hash === "#chat" ||
        window.location.search.includes("humura"))
    ) {
      setIsOpen(true);
    }

    return () => window.removeEventListener("open-humura-ai", handleOpen);
  }, []);

  const handleResetChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: "humura",
        text: initialGreeting,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setShowHotlineMenu(false);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputMessage).trim();
    if (!query || isLoading) return;

    const crisisDetected = isCrisisTrigger(query);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      isCrisis: crisisDetected,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage("");
    setIsLoading(true);

    const historyPayload = messages.slice(-12).map((m) => ({
      role: m.sender === "user" ? "user" : "model",
      content: m.text,
    }));

    let replyText = "";

    try {
      // 1. Try standard /api/humura/chat (proxied by Vite in dev, Express in fullstack, or Netlify redirects)
      try {
        const res = await fetch("/api/humura/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: query,
            language,
            history: historyPayload,
          }),
        });

        const contentType = res.headers.get("content-type") || "";
        if (res.ok && contentType.includes("application/json")) {
          const data = await res.json();
          if (data && data.reply) {
            replyText = data.reply;
          }
        }
      } catch (e) {
        console.warn("Direct /api/humura/chat attempt skipped:", e);
      }

      // 2. If running on Netlify and /api redirect wasn't reached, try direct Netlify Function path
      if (!replyText) {
        try {
          const netlifyRes = await fetch("/.netlify/functions/humura-chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              message: query,
              language,
              history: historyPayload,
            }),
          });

          const ct = netlifyRes.headers.get("content-type") || "";
          if (netlifyRes.ok && ct.includes("application/json")) {
            const data = await netlifyRes.json();
            if (data && data.reply) {
              replyText = data.reply;
            }
          }
        } catch (e) {
          console.warn("Netlify function direct attempt skipped:", e);
        }
      }

      // 3. If client has VITE_GEMINI_API_KEY specified in Netlify or local env, query Gemini directly
      if (!replyText) {
        const clientApiKey = (import.meta as any).env?.VITE_GEMINI_API_KEY;
        if (clientApiKey) {
          try {
            const clientResult = await generateHumuraReply(clientApiKey, query, language, historyPayload);
            if (clientResult?.reply) {
              replyText = clientResult.reply;
            }
          } catch (err) {
            console.warn("Direct client-side Gemini fallback attempt:", err);
          }
        }
      }

      // 4. Guaranteed intelligent contextual knowledge engine fallback (deep contextual recovery counsel)
      if (!replyText) {
        replyText = generateIntelligentFallback(query, language, historyPayload);
      }

      const humuraMsg: ChatMessage = {
        id: `humura-${Date.now()}`,
        sender: "humura",
        text: replyText || "Humura, we are here with you.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        isCrisis: crisisDetected,
      };
      setMessages((prev) => [...prev, humuraMsg]);
    } catch (err) {
      console.warn("Unexpected chat error, using resilient recovery counsel:", err);
      const emergencyReply = generateIntelligentFallback(query, language, historyPayload);
      const humuraMsg: ChatMessage = {
        id: `humura-${Date.now()}`,
        sender: "humura",
        text: emergencyReply,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        isCrisis: crisisDetected,
      };
      setMessages((prev) => [...prev, humuraMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getTodayLabel = () => {
    if (language === "rw") return "Uyu munsi";
    if (language === "fr") return "Aujourd'hui";
    return "Today";
  };

  return (
    <>
      {/* Floating Trigger Button - Small and Round (Mobile & Desktop) */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[9990] select-none">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-[#1B4332] via-[#244b4e] to-[#2b5278] hover:brightness-110 text-white shadow-xl hover:shadow-2xl active:scale-95 transition-all duration-200 flex items-center justify-center cursor-pointer border-2 border-white/40 dark:border-white/20 ring-4 ring-[#4fae5c]/25"
          aria-label={isOpen ? "Close Humura AI" : "Open Humura AI"}
          title="Humura AI · 24/7 Recovery Support"
        >
          {isOpen ? (
            <X className="w-5 h-5 sm:w-6 sm:h-6 text-white transition-transform duration-200" />
          ) : (
            <>
              <Flame className="w-6 h-6 sm:w-7 sm:h-7 text-[#f6be3c] transition-transform duration-200" />
              {/* Online Pulse Indicator */}
              <span className="absolute top-0.5 right-0.5 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4fae5c] opacity-80" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#4fae5c] border-2 border-white dark:border-[#17212b]" />
              </span>
            </>
          )}
        </button>
      </div>

      {/* Telegram-Style Chat Modal Window - Fully Responsive (Fullscreen on Mobile, Floating Card on Desktop) */}
      {isOpen && (
        <div
          className="fixed inset-0 sm:inset-auto sm:bottom-24 sm:right-6 z-[9999] w-full sm:w-[400px] h-[100dvh] sm:h-[600px] sm:max-h-[85vh] flex flex-col rounded-none sm:rounded-3xl bg-[#e4ebf1] dark:bg-[#0e1621] shadow-2xl overflow-hidden border-0 sm:border sm:border-gray-300/60 sm:dark:border-white/10 animate-in fade-in sm:slide-in-from-bottom-6 duration-200"
          style={{
            fontFamily:
              "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
          }}
        >
          {/* Telegram Header */}
          <div className="bg-[#ffffff] dark:bg-[#17212b] px-3 sm:px-4 py-3 text-gray-900 dark:text-white flex items-center justify-between border-b border-gray-200 dark:border-black/30 shrink-0 select-none shadow-xs z-20 pt-[max(0.75rem,env(safe-area-inset-top))]">
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Mobile Back Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="sm:hidden p-1.5 -ml-1 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                aria-label="Close chat"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Telegram Circular Avatar */}
              <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-[#2b5278] to-[#3a6d9b] flex items-center justify-center text-white shrink-0 shadow-xs">
                <Flame className="w-5 h-5 text-[#f6be3c]" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#4fae5c] border-2 border-white dark:border-[#17212b]" />
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-semibold text-sm sm:text-[15px] leading-tight text-gray-900 dark:text-white">
                    {t.humura.title}
                  </h3>
                  <span className="bg-[#2b5278]/15 dark:bg-[#2b5278]/40 text-[#2b5278] dark:text-[#64b5f6] text-[10px] font-bold px-1.5 py-0.2 rounded leading-tight">
                    bot
                  </span>
                </div>
                <p className="text-[11px] sm:text-[12px] text-[#4fae5c] font-medium leading-tight">
                  {isLoading ? (
                    <span className="text-gray-500 dark:text-gray-400">typing...</span>
                  ) : (
                    "online · listening & guidance"
                  )}
                </p>
              </div>
            </div>

            {/* Telegram Header Controls */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setShowHotlineMenu(!showHotlineMenu)}
                className={`p-2 rounded-full transition-colors cursor-pointer ${
                  showHotlineMenu
                    ? "bg-[#2b5278]/20 text-[#2b5278] dark:text-[#64b5f6]"
                    : "text-gray-500 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10"
                }`}
                title="Crisis Call & WhatsApp"
                aria-label="Crisis Phone & WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </button>

              <button
                onClick={handleResetChat}
                className="p-2 rounded-full text-gray-500 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                title="Start New Conversation"
                aria-label="Restart chat"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full text-gray-500 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors cursor-pointer ml-1"
                aria-label="Close chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Hotline Dropdown Tray */}
          {showHotlineMenu && (
            <div className="bg-white dark:bg-[#1e2c3a] border-b border-gray-200 dark:border-black/30 p-3 shadow-md text-xs space-y-2.5 animate-in slide-in-from-top-2 duration-150 z-10">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-700 dark:text-gray-200 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#4fae5c]" />
                  {language === "rw"
                    ? "Ubutabazi Bwihuse & Kwivuza"
                    : language === "fr"
                    ? "Assistance d'Urgence & Sevrage"
                    : "Direct Crisis Hotlines & Hospital Help"}
                </span>
                <button
                  onClick={() => setShowHotlineMenu(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-white"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href="tel:+250734300113"
                  className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-[#2b5278] text-white font-medium hover:bg-[#234363] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call +250 734 300 113</span>
                </a>
                <a
                  href="https://wa.me/250734300113"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-[#25D366] text-white font-medium hover:opacity-90 transition-opacity"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="flex items-center justify-between text-[11px] text-gray-500 dark:text-gray-400 pt-1">
                <span>Caraes Ndera & CHUK Bridge</span>
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="text-[#2b5278] dark:text-[#64b5f6] font-semibold underline"
                >
                  {language === "rw" ? "Inyandiko y'Ibanga" : "Private Form"}
                </Link>
              </div>
            </div>
          )}

          {/* Telegram Chat History Stream */}
          <div
            className="flex-1 overflow-y-auto p-3.5 space-y-2.5 bg-[#e4ebf1] dark:bg-[#0e1621]"
            style={{
              backgroundImage:
                "radial-gradient(circle at center, rgba(0,0,0,0.03) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          >
            {/* Telegram Centered Floating Date Pill */}
            <div className="flex justify-center my-1 sticky top-1 z-10">
              <span className="bg-black/30 dark:bg-black/40 text-white/95 text-[11px] font-medium px-3 py-0.5 rounded-full shadow-xs backdrop-blur-xs">
                {getTodayLabel()}
              </span>
            </div>

            {messages.map((m) => {
              const isUser = m.sender === "user";

              return (
                <div
                  key={m.id}
                  className={`flex items-end gap-1.5 max-w-[85%] sm:max-w-[80%] ${
                    isUser ? "ml-auto justify-end" : "mr-auto justify-start"
                  }`}
                >
                  {/* Telegram Message Bubble */}
                  <div
                    className={`relative px-3.5 py-2.5 text-[13.5px] leading-relaxed shadow-xs ${
                      isUser
                        ? "bg-[#2b5278] text-white rounded-2xl rounded-br-xs"
                        : "bg-white dark:bg-[#212d3b] text-gray-900 dark:text-[#f5f5f5] rounded-2xl rounded-bl-xs border border-black/5 dark:border-white/5"
                    }`}
                  >
                    {/* Message Body */}
                    <div className="break-words pb-3 sm:pb-3.5">
                      {renderMessageContent(m.text, isUser)}
                    </div>

                    {/* Integrated Telegram Crisis Card (If crisis keywords detected) */}
                    {!isUser && m.isCrisis && (
                      <div className="mt-2 pt-2 border-t border-gray-200 dark:border-white/10 space-y-2">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                          <Hospital className="w-3.5 h-3.5" />
                          <span>
                            {language === "rw"
                              ? "Ubutabazi Bwihuse & Ubufasha Bwa Caraes Ndera / CHUK"
                              : language === "fr"
                              ? "Secours Immédiat & Hôpitaux Partenaires"
                              : "Immediate Hospital & Crisis Channels"}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          <a
                            href="tel:+250734300113"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#2b5278] text-white text-[11px] font-semibold hover:opacity-90 transition-opacity"
                          >
                            <Phone className="w-3 h-3" />
                            <span>+250 734 300 113</span>
                          </a>
                          <a
                            href="https://wa.me/250734300113"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#25D366] text-white text-[11px] font-semibold hover:opacity-90 transition-opacity"
                          >
                            <MessageCircle className="w-3 h-3" />
                            <span>WhatsApp</span>
                          </a>
                          <Link
                            to="/contact"
                            onClick={() => setIsOpen(false)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-gray-100 dark:bg-white/10 text-gray-800 dark:text-white text-[11px] font-medium hover:bg-gray-200 dark:hover:bg-white/20 transition-colors"
                          >
                            <ShieldCheck className="w-3 h-3 text-[#4fae5c]" />
                            <span>{language === "rw" ? "Inyandiko y'Ibanga" : "Private Form"}</span>
                          </Link>
                        </div>
                      </div>
                    )}

                    {/* Telegram Bubble Meta: Timestamp + Status */}
                    <div
                      className={`absolute bottom-1 right-2 flex items-center gap-1 text-[10px] select-none ${
                        isUser
                          ? "text-white/70"
                          : "text-gray-400 dark:text-gray-400"
                      }`}
                    >
                      <span>{m.timestamp}</span>
                      {isUser && <CheckCheck className="w-3.5 h-3.5 text-[#64b5f6]" />}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Telegram Typing Animation Bubble */}
            {isLoading && (
              <div className="flex items-end gap-1.5 max-w-[80%] mr-auto">
                <div className="bg-white dark:bg-[#212d3b] border border-black/5 dark:border-white/5 rounded-2xl rounded-bl-xs px-3.5 py-2.5 flex items-center gap-1.5 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-[#2b5278] dark:bg-[#64b5f6] animate-bounce [animation-delay:0ms]" />
                  <span className="w-2 h-2 rounded-full bg-[#2b5278] dark:bg-[#64b5f6] animate-bounce [animation-delay:180ms]" />
                  <span className="w-2 h-2 rounded-full bg-[#2b5278] dark:bg-[#64b5f6] animate-bounce [animation-delay:360ms]" />
                  <span className="text-[11px] text-gray-500 dark:text-gray-400 font-medium ml-1">
                    {language === "rw"
                      ? "Humura AI arimo gutekereza..."
                      : language === "fr"
                      ? "Humura AI est en train d'écrire..."
                      : "Humura AI is typing..."}
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Telegram Bottom Input Bar */}
          <div className="bg-[#ffffff] dark:bg-[#17212b] p-2.5 sm:p-3 border-t border-gray-200 dark:border-black/30 shrink-0 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={
                  language === "rw"
                    ? "Andika ubutumwa hano..."
                    : language === "fr"
                    ? "Écrivez un message ici..."
                    : "Write a message..."
                }
                disabled={isLoading}
                className="flex-1 bg-[#f0f2f5] dark:bg-[#242f3d] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-400 rounded-full px-4 py-2.5 text-base sm:text-[13.5px] outline-none border border-transparent focus:border-[#2b5278]/40 dark:focus:border-[#64b5f6]/40 transition-colors"
              />

              {/* Telegram Circular Send Button */}
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputMessage.trim() || isLoading}
                className="w-10 h-10 rounded-full bg-[#2b5278] hover:bg-[#234363] text-white flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-150 shrink-0 cursor-pointer shadow-xs"
                aria-label={t.humura.sendBtn}
                title={t.humura.sendBtn}
              >
                <Send className="w-4 h-4 ml-0.5" />
              </button>
            </div>

            {/* Telegram Micro Security & Contact Footer */}
            <div className="flex items-center justify-between px-2 pt-2 text-[10.5px] text-gray-500 dark:text-gray-400 select-none">
              <span className="flex items-center gap-1 truncate">
                <ShieldCheck className="w-3 h-3 text-[#4fae5c]" />
                <span>100% Confidential · Kigali, Rwanda</span>
              </span>
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="text-[#2b5278] dark:text-[#64b5f6] hover:underline font-semibold shrink-0"
              >
                {language === "rw" ? "Twandikire" : language === "fr" ? "Nous Écrire" : "Direct Form"}
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default HumuraAI;
