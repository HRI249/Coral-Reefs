import React, { useState, useRef, useEffect } from 'react';
import { askReefIntelligence } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Send, Terminal, Cpu } from 'lucide-react';

const ReefAI: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'REEF.AI UPLINK ESTABLISHED. WAITING FOR INPUT. ASK ABOUT NURSERY PROTOCOLS.' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const response = await askReefIntelligence(input);
    
    const aiMsg: ChatMessage = { role: 'model', text: response };
    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  return (
    <section id="ai-uplink" className="bg-ln-neon py-24 px-4 md:px-8 clip-diagonal-reverse">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
             <div className="inline-flex items-center justify-center w-16 h-16 bg-black rounded-full mb-4">
                <Cpu className="text-ln-neon" size={32} />
             </div>
            <h2 className="text-5xl md:text-7xl font-header font-bold uppercase text-black mb-2">Reef Intelligence</h2>
            <p className="font-mono text-black/70 uppercase tracking-widest">Powered by Gemini 2.5 Flash // Neural Net Active</p>
        </div>

        <div className="bg-black rounded-lg p-2 shadow-2xl transform -skew-x-2 border-4 border-black">
            <div className="bg-ln-gray rounded-sm h-[400px] flex flex-col relative overflow-hidden">
                {/* CRT Scanline effect */}
                <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_2px,3px_100%]"></div>
                
                {/* Header of Terminal */}
                <div className="bg-black p-3 flex justify-between items-center border-b border-ln-neon/30">
                    <div className="flex items-center space-x-2">
                        <Terminal size={16} className="text-ln-neon" />
                        <span className="text-ln-neon font-mono text-xs">ROOT@REEF-VELOCITY:~#</span>
                    </div>
                    <div className="flex space-x-1">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 font-mono text-sm relative z-0 no-scrollbar">
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] p-4 ${msg.role === 'user' ? 'bg-ln-neon text-black' : 'bg-black border border-ln-neon text-ln-neon'}`}>
                                {msg.role === 'model' && <span className="block text-[10px] opacity-50 mb-1">SYSTEM_RESPONSE:</span>}
                                <p className="leading-relaxed">{msg.text}</p>
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="bg-black border border-ln-neon text-ln-neon p-4 animate-pulse">
                                CALCULATING OPTIMAL TRAJECTORY...
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="bg-black p-4 border-t border-ln-neon/30 flex space-x-4 relative z-20">
                    <input 
                        type="text" 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="ENTER QUERY_ [Ex: How fast do corals grow?]"
                        className="flex-1 bg-transparent border-b border-gray-700 text-white font-mono focus:outline-none focus:border-ln-neon py-2 transition-colors placeholder-gray-600"
                    />
                    <button 
                        onClick={handleSend}
                        className="bg-ln-neon text-black p-2 hover:bg-white transition-colors"
                    >
                        <Send size={20} />
                    </button>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default ReefAI;