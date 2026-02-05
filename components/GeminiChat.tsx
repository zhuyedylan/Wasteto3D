import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Sparkles } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { SectionId } from '../types';

export const GeminiChat: React.FC = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: '你好！我是本项目的AI科研助手。关于咖啡渣改性、挤出温度(195-240℃)或开源协议的任何问题，都可以问我！' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !process.env.API_KEY) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const systemInstruction = `
        You are the AI spokesperson for the 'Waste to 3D' open source project by the 'Hogwarts Girls' team.
        
        Project Details from the research paper:
        - Goal: Recycle coffee grounds and PLA straws/PETG cups into 3D printing filament.
        - Method: Density separation (salt water), Drying (8 hours), Chemical Modification (ESO + Citric Acid), Extrusion.
        - Temperatures: Drying (Coffee 100C, PLA 80C, PETG 65C), Extrusion (195-240C).
        - Results: Filament is matte, smells like coffee, costs ~66 RMB/kg (vs 200 RMB market). Toughness increased by 20%.
        - Future: Adding nano calcium carbonate/talc for heat resistance.
        
        Tone: Encouraging, scientific but accessible (Grade 6 level enthusiast), and focused on open-source collaboration.
        Language: Simplified Chinese (unless asked otherwise).
        Keep answers concise (under 100 words).
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMessage,
        config: {
          systemInstruction: systemInstruction,
        },
      });

      const text = response.text || "抱歉，我现在无法回答。请检查网络或稍后再试。";
      setMessages(prev => [...prev, { role: 'model', text }]);
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "连接科研数据库失败，请稍后再试。" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id={SectionId.CHAT} className="py-12 bg-stone-50 border-t border-stone-200">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-amber-100 flex flex-col h-[600px]">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-amber-600 to-orange-700 p-4 flex items-center justify-between">
            <div className="flex items-center text-white">
              <div className="bg-white/20 p-2 rounded-full mr-3">
                 <Sparkles size={20} />
              </div>
              <div>
                <h3 className="font-bold">AI 科研助手</h3>
                <p className="text-xs text-amber-100">Powered by Gemini 3 Flash</p>
              </div>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50 scrollbar-hide">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl p-4 ${
                    msg.role === 'user'
                      ? 'bg-amber-600 text-white rounded-tr-none'
                      : 'bg-white border border-stone-200 text-stone-800 rounded-tl-none shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1 opacity-70 text-xs">
                     {msg.role === 'user' ? <User size={12}/> : <Bot size={12}/>}
                     <span>{msg.role === 'user' ? '你' : 'Hogwarts AI'}</span>
                  </div>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-stone-200 rounded-2xl rounded-tl-none p-4 shadow-sm flex items-center gap-2">
                  <Loader2 className="animate-spin text-amber-600" size={16} />
                  <span className="text-stone-500 text-sm">正在查阅实验记录...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-stone-100">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="问问我关于配方比例的问题..."
                className="w-full pl-4 pr-12 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-stone-700 placeholder-stone-400"
                disabled={!process.env.API_KEY}
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !input.trim() || !process.env.API_KEY}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 disabled:opacity-50 disabled:hover:bg-amber-600 transition-colors"
              >
                <Send size={18} />
              </button>
            </div>
            {!process.env.API_KEY && (
                <p className="text-xs text-red-400 mt-2 text-center">API Key Missing: Chat unavailable.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};