import { useState } from "react";

export default function AIChat() {

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Ask about vehicles, OEM numbers, manufacturers, or market coverage.",
    },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", text: input },
      {
        role: "assistant",
        text: "This is a placeholder AI response about automotive market analytics.",
      },
    ]);

    setInput("");
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)]">

      {/* TITLE */}

      <h1 className="text-2xl font-semibold mb-4">
        AI Market Analytics
      </h1>

      {/* CHAT CONTAINER */}

      <div className="flex flex-col flex-1 bg-white rounded-lg shadow overflow-hidden">

        {/* MESSAGES */}

        <div className="flex-1 overflow-y-auto p-6 space-y-4">

          {messages.map((msg, index) => (

            <div
              key={index}
              className={`flex ${
                msg.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >

              <div
                className={`max-w-[70%] px-4 py-3 rounded-lg text-sm ${
                  msg.role === "user"
                    ? "bg-orange-500 text-white"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                {msg.text}
              </div>

            </div>

          ))}

        </div>

        {/* INPUT */}

        <div className="border-t p-4 flex gap-2 bg-white">

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about OEM cross references, suppliers, or market trends..."
            className="flex-1 border rounded-md px-3 py-2 focus:ring-2 focus:ring-orange-500"
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
          />

          <button
            onClick={sendMessage}
            className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
          >
            Send
          </button>

        </div>

      </div>

    </div>
  );
}