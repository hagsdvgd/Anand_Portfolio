// src/ChatBot.jsx
import React, { useState } from 'react';
import Spline from '@splinetool/react-spline';

const ChatBot = () => {
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;
    setLoading(true);

    const newChat = [...chat, { role: 'user', content: message }];
    setChat(newChat);
    setMessage('');

    try {
      const response = await fetch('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', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();
      setChat([...newChat, { role: 'assistant', content: data.reply }]);
    } catch (err) {
      setChat([...newChat, { role: 'assistant', content: '❌ Error connecting to backend' }]);
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-700 via-black-400 to-black-300 text-white p-4 flex flex-col md:flex-row gap-6 items-center justify-center">
      
      {/* Spline Model */}
      <div className="w-full md:w-100% h-96 md:h-[700px] rounded-lg overflow-hidden shadow-2xl border border-indigo-700">
        <Spline scene="https://prod.spline.design/yHB2iun2L2omcgNv/scene.splinecode" />
      </div>

      {/* Chat Interface */}
      <div className="w-full md:w-1/2 max-w-xl bg-white/10 backdrop-blur-md rounded-lg p-6 shadow-xl border border-white/20">
        <h2 className="text-3xl font-bold mb-4 text-center">⚡NeuroNode AI</h2>

        <div className="space-y-2 mb-4 max-h-80 overflow-y-auto">
          {chat.map((c, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-xl ${
                c.role === 'user'
                  ? 'bg-blue-700/50 text-right'
                  : 'bg-green-700/80 text-left'
              }`}
            >
              <strong>{c.role === 'user' ? 'You' : 'Bot'}:</strong> {c.content}
            </div>
          ))}
          {loading && <div className="text-black-300">⏳ Bot is typing...</div>}
        </div>

        <div className="flex gap-2 mt-2">
          <input
            type="text"
            className="flex-1 p-2 rounded-lg bg-grey/10 border border-black/20 text-black focus:outline-none"
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          />
          <button
            onClick={sendMessage}
            className="px-4 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-700 transition text-white font-semibold"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;
