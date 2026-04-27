import React, { useState, useEffect, useRef } from 'react';
import { Send, Trash2, Bot, Sparkles } from 'lucide-react';
import { chatbotData, quickButtons } from '../data/chatbotData';
import { useCoins } from '../hooks/useCoins';
import { useCurrency } from '../context/CurrencyContext';

export function ChatBot() {
  const { coins } = useCoins();
  const { formatPrice } = useCurrency();
  
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('chat_history_v7');
    return saved ? JSON.parse(saved) : [
      { 
        id: 1, 
        type: 'bot', 
        text: "Hello! I'm your Crypto Assistant. Ask me anything about market prices, trends, or security!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];
  });
  
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
    localStorage.setItem('chat_history_v7', JSON.stringify(messages));
  }, [messages, isTyping]);

  const getLiveContextResponse = (normalized) => {
    if (!coins || coins.length === 0) return null;

    if (normalized.includes("bitcoin price") || (normalized.includes("btc") && normalized.includes("price"))) {
      const btc = coins.find(c => c.symbol.toLowerCase() === 'btc');
      return btc ? `The current price of Bitcoin (BTC) is ${formatPrice(btc.current_price)}. 24h Change: ${btc.price_change_percentage_24h.toFixed(2)}%.` : null;
    }

    if (normalized.includes("ethereum price") || (normalized.includes("eth") && normalized.includes("price"))) {
      const eth = coins.find(c => c.symbol.toLowerCase() === 'eth');
      return eth ? `The current price of Ethereum (ETH) is ${formatPrice(eth.current_price)}. 24h Change: ${eth.price_change_percentage_24h.toFixed(2)}%.` : null;
    }

    if (normalized.includes("top coin") || normalized.includes("top gainer")) {
      const topGainer = [...coins].sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h)[0];
      return topGainer ? `Today's top performer is ${topGainer.name} (${topGainer.symbol.toUpperCase()}), which has surged ${topGainer.price_change_percentage_24h.toFixed(2)}% in the last 24 hours.` : null;
    }

    if (normalized.includes("market status")) {
      const btcChange = coins.find(c => c.symbol.toLowerCase() === 'btc')?.price_change_percentage_24h || 0;
      const status = btcChange > 2 ? "Bullish 🚀" : btcChange < -2 ? "Bearish 📉" : "Neutral ⚖️";
      return `Current market sentiment is ${status}. Bitcoin has moved ${btcChange.toFixed(2)}% today. Check the main table for real-time updates!`;
    }

    return null;
  };

  const findResponse = (query) => {
    const normalized = query.toLowerCase().trim();
    const liveResponse = getLiveContextResponse(normalized);
    if (liveResponse) return liveResponse;

    if (chatbotData[normalized]) {
      const val = chatbotData[normalized];
      return chatbotData[val] || val;
    }

    const keys = Object.keys(chatbotData);
    const foundKey = keys.find(key => normalized.includes(key));
    if (foundKey) {
      const val = chatbotData[foundKey];
      return chatbotData[val] || val;
    }

    return chatbotData["default"];
  };

  const handleSend = (text) => {
    const query = text || input;
    if (!query.trim()) return;

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages(prev => [...prev, { id: Date.now(), type: 'user', text: query, timestamp }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = findResponse(query);
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        type: 'bot', 
        text: response,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setIsTyping(false);
    }, 1200);
  };

  const clearChat = () => {
    setMessages([{ 
      id: 1, 
      type: 'bot', 
      text: "Hello! I'm your Crypto Assistant. How can I help you today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);
  };

  return (
    <div className="w-full h-[calc(100vh-6rem)] max-h-[680px] rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xl overflow-hidden flex flex-col">
      
      {/* Header */}
      <div className="px-4 py-3 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white flex justify-between items-center shrink-0 text-sm font-bold">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-xl border border-white/20">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <h3 className="tracking-wider uppercase text-[10px] font-black">AI Assistant</h3>
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500"></span>
              </span>
              <span className="text-[8px] uppercase tracking-[0.1em] font-black opacity-80">Online</span>
            </div>
          </div>
        </div>
        <button onClick={clearChat} className="p-1.5 hover:bg-white/10 rounded-lg transition-all active:scale-90">
          <Trash2 className="w-3.5 h-3.5 opacity-70" />
        </button>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.type === 'user' ? 'items-end' : 'items-start'}`}>
            <div className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-[12.5px] leading-relaxed shadow-sm transition-all ${
              msg.type === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none font-bold' 
                : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-700 rounded-tl-none'
            }`}>
              {msg.text}
            </div>
            <span className="text-[7px] text-gray-400 mt-1 px-1 font-black uppercase tracking-widest">{msg.timestamp}</span>
          </div>
        ))}
        {isTyping && (
          <div className="flex items-start">
            <div className="bg-white dark:bg-gray-800 px-4 py-2.5 rounded-2xl rounded-tl-none border border-gray-100 dark:border-gray-700 flex items-center gap-2 shadow-sm">
               <div className="flex gap-1">
                <div className="w-1 h-1 bg-blue-600 rounded-full animate-bounce" />
                <div className="w-1 h-1 bg-blue-600 rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-1 h-1 bg-blue-600 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
              <span className="text-[9px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-tighter">Analyzing...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions */}
      <div className="px-4 py-2 flex gap-2 overflow-x-auto hide-scrollbar border-t border-gray-50 dark:border-gray-800/50 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl shrink-0">
        {quickButtons.map((btn) => (
          <button
            key={btn.label}
            onClick={() => handleSend(btn.query)}
            className="whitespace-nowrap px-3 py-1 bg-gray-100 dark:bg-gray-800 hover:bg-blue-600 hover:text-white rounded-full text-[9px] font-black transition-all border border-gray-200 dark:border-gray-700 uppercase tracking-tighter"
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Input area */}
      <div className="border-t px-3 py-3 bg-white dark:bg-[#0B0E14] flex items-center shrink-0">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="relative flex items-center w-full group"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about crypto..."
            className="w-full bg-gray-100 dark:bg-gray-800 border-none rounded-xl py-3 pl-4 pr-12 text-[12px] focus:ring-4 focus:ring-blue-600/10 dark:text-white font-bold transition-all"
          />
          <button 
            type="submit"
            disabled={!input.trim()}
            className="absolute right-1.5 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-all shadow-lg shadow-blue-600/30 active:scale-90"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
