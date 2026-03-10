export default function MessageBubble({ message, sender }) {
  const isUser = sender === "user";

  return (
    <div
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      } mb-3`}
    >

      <div
        className={`px-4 py-2 rounded-lg max-w-md ${
          isUser
            ? "bg-orange-500 text-white"
            : "bg-white border"
        }`}
      >
        {message}
      </div>

    </div>
  );
}