import { useState } from "react";
import MessageBubble from "./MessageBubble";

export default function ChatWindow() {
  const [messages, setMessages] = useState([]);

  const sendMessage = () => {
    setMessages([
      ...messages,
      { sender: "user", message: "Example query" },
      { sender: "ai", message: "AI analysis response..." },
    ]);
  };

  return (
    <div className="bg-gray-100 rounded-lg p-4 h-[500px] flex flex-col">

      <div className="flex-1 overflow-y-auto mb-4">

        {messages.map((msg, i) => (
          <MessageBubble key={i} {...msg} />
        ))}

      </div>

      <button
        onClick={sendMessage}
        className="bg-orange-500 text-white px-4 py-2 rounded"
      >
        Send Test Message
      </button>

    </div>
  );
}