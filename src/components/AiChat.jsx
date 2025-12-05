import React, { useState } from "react";

const AiChat = () => {
  const [messages, setMessages] = useState([
    { sender: "ai", text: "Hello! I am your AI research assistant." },
  ]);

  const [history, setHistory] = useState([
    { id: 1, title: "Conversation 1", messages: [] },
  ]);

  const [activeChat, setActiveChat] = useState(1);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input.trim() };
    const updated = [...messages, userMsg];

    setMessages(updated);
    setInput("");

    setTimeout(() => {
      setMessages([
        ...updated,
        { sender: "ai", text: "AI Response: This is a smooth clean reply." },
      ]);
    }, 300);

    setHistory((prev) =>
      prev.map((chat) =>
        chat.id === activeChat ? { ...chat, messages: updated } : chat
      )
    );
  };

  const loadChat = (chat) => {
    setActiveChat(chat.id);
    setMessages(
      chat.messages.length
        ? chat.messages
        : [{ sender: "ai", text: "Start your conversation..." }]
    );
  };

  const startNewChat = () => {
    const newId = history.length + 1;
    const newChat = {
      id: newId,
      title: `Conversation ${newId}`,
      messages: [],
    };

    setHistory([...history, newChat]);
    setActiveChat(newId);
    setMessages([{ sender: "ai", text: "New conversation started." }]);
  };

  return (
    <div className="flex h-screen bg-gradient-to-b from-black via-slate-900 to-gray-900 text-white overflow-hidden">

      {/* SIDEBAR */}
      <div className="w-64 bg-black/30 backdrop-blur-2xl border-r border-white/10 p-4 flex flex-col">
        <button
          onClick={startNewChat}
          className="bg-white/10 hover:bg-white/20 py-3 rounded-lg text-center font-semibold mb-4"
        >
          + New Chat
        </button>

        <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2">
          {history.map((chat) => (
            <div
              key={chat.id}
              className={`p-3 rounded-lg cursor-pointer text-sm ${
                activeChat === chat.id
                  ? "bg-white/20 shadow-md"
                  : "bg-white/5 hover:bg-white/10"
              }`}
              onClick={() => loadChat(chat)}
            >
              {chat.title}
            </div>
          ))}
        </div>
      </div>

      {/* MAIN CHAT AREA */}
      <div className="flex flex-col flex-1">

        {/* CHAT MESSAGES */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 flex justify-center">
          <div className="w-full max-w-3xl space-y-5">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[80%] p-4 rounded-2xl text-base leading-relaxed shadow-lg ${
                  m.sender === "user"
                    ? "ml-auto bg-blue-600 text-white"
                    : "bg-white/10 backdrop-blur-xl text-gray-100"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
        </div>

        {/* INPUT BAR (ChatGPT Style) */}
        <div className="p-4 border-t border-white/10 bg-black/20 backdrop-blur-xl">
          <div className="max-w-3xl mx-auto w-full flex gap-3">
            <input
              className="flex-1 p-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button
              onClick={sendMessage}
              className="px-6 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold"
            >
              Send
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AiChat;
