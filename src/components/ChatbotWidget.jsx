import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';

function ChatbotWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open && (
        <div className="w-80 h-[26rem] bg-white shadow-xl rounded-lg p-4 border border-gray-200">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-lg">AI Assistant</h3>
            <button onClick={() => setOpen(false)} className="text-red-500 font-bold text-sm">
              ✕
            </button>
          </div>
          <div className="h-64 overflow-y-auto text-sm text-gray-700 border p-2 rounded mb-2">
            <p>Hi! I’m here to help with blood requests, donations, and questions about Thalassemia.</p>
          </div>
          <input
            type="text"
            placeholder="Type your message..."
            className="w-full px-3 py-2 border rounded text-sm"
          />
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:scale-110 transition"
      >
        <MessageCircle size={24} />
      </button>
    </div>
  );
}

export default ChatbotWidget;
