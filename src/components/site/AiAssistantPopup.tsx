'use client';

import { Bot, Send, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AI_KNOWLEDGE, AI_QUICK_PROMPTS } from '@/data/assistant';
import type { ChatMessage } from '@/types';
import { useSite } from './SiteProvider';

const GREETING: ChatMessage = {
  sender: 'bot',
  text: 'Здраво! Јас сум дигиталниот AI асистент на САБА. Прашајте ме за насоките, уписите 2026/27, школарината, стипендиите или онлајн моделот на настава!',
};
const FALLBACK = 'За подетални и индивидуални прашања, ве поканувам да стапите во директен контакт со администрацијата на САБА (+389 78 384 005) или да закажете средба преку копчето подолу.';

export default function AiAssistantPopup() {
  const { openEnroll } = useSite();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([GREETING]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const sendQuery = (customText?: string) => {
    const text = (customText ?? input).trim();
    if (!text) return;
    setMessages((prev) => [...prev, { sender: 'user', text }]);
    if (!customText) setInput('');

    setTimeout(() => {
      const lower = text.toLowerCase();
      const found = AI_KNOWLEDGE.find((item) => item.keywords.some((kw) => lower.includes(kw)));
      setMessages((prev) => [...prev, { sender: 'bot', text: found ? found.answer : FALLBACK, showRedirect: !found }]);
    }, 350);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-3 w-[340px] sm:w-[390px] h-[500px] max-h-[78vh] glass-card bg-white/95 rounded-[1.75rem] shadow-2xl border border-[#0096C7]/30 flex flex-col overflow-hidden animate-fade-up">
          <div className="p-4 bg-gradient-to-r from-[#271953] to-[#0096C7] text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center"><Bot className="w-5 h-5 text-[#E0F4FC]" /></div>
              <div>
                <div className="text-xs font-black flex items-center gap-1.5"><span>САБА AI Асистент</span><span className="w-2 h-2 rounded-full bg-emerald-400" /></div>
                <div className="text-[10px] text-[#E0F4FC]/85">Официјални информации за ученици и родители</div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors" aria-label="Затвори асистент"><X className="w-4 h-4" /></button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#F4F7FB]/80" aria-live="polite">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[86%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed whitespace-pre-line ${
                  m.sender === 'user' ? 'bg-[#271953] text-white rounded-br-sm' : 'bg-white text-slate-800 border border-[#271953]/10 shadow-sm rounded-bl-sm'}`}>
                  {m.text}
                </div>
                {m.showRedirect && (
                  <button onClick={() => { setIsOpen(false); openEnroll(); }} className="mt-1.5 px-3.5 py-1.5 rounded-xl bg-[#0096C7] text-white text-[11px] font-extrabold shadow-sm hover:opacity-95">
                    Пренасочи кон администрација / пријава →
                  </button>
                )}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <div className="px-3 py-2 bg-white/90 border-t border-[#271953]/10 flex gap-1.5 overflow-x-auto">
            {AI_QUICK_PROMPTS.map((prompt) => (
              <button key={prompt} onClick={() => sendQuery(prompt)} className="px-2.5 py-1 rounded-lg bg-[#E0F4FC]/80 hover:bg-[#0096C7] text-[#271953] hover:text-white text-[10px] font-bold whitespace-nowrap transition-colors shrink-0">{prompt}</button>
            ))}
          </div>

          <div className="p-3 bg-white border-t border-[#271953]/10 flex items-center gap-2">
            <input
              type="text" value={input} maxLength={300}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendQuery()}
              placeholder="Поставете прашање за САБА..."
              aria-label="Вашето прашање"
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#F4F7FB] border border-[#271953]/15 text-xs text-[#271953] focus:outline-none focus:border-[#0096C7]"
            />
            <button onClick={() => sendQuery()} className="p-2.5 rounded-xl bg-gradient-to-r from-[#271953] to-[#0096C7] text-white hover:opacity-95 transition-opacity" aria-label="Испрати"><Send className="w-4 h-4" /></button>
          </div>
        </div>
      )}

      <button onClick={() => setIsOpen(!isOpen)} className="group flex items-center gap-3 px-5 py-3.5 rounded-full bg-gradient-to-r from-[#271953] to-[#0096C7] text-white font-extrabold shadow-xl shadow-[#271953]/30 border border-white/25 hover:scale-[1.03] transition-all" aria-expanded={isOpen}>
        <div className="relative">
          <Bot className="w-5 h-5 text-[#E0F4FC]" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#271953]" />
        </div>
        <span className="text-xs tracking-wide">{isOpen ? 'Затвори асистент' : 'Прашај го САБА AI'}</span>
      </button>
    </div>
  );
}
