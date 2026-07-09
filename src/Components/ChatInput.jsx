import { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";

function ChatInput({ onSend }) {
  const [message, setMessage] = useState("");

  const sendMessage = () => {
    if (!message.trim()) return;

    onSend(message);
    setMessage("");
  };

  return (
    <div className="flex gap-3 border-t p-4 bg-white">
      <input
        type="text"
        value={message}
        placeholder="Describe today's interaction..."
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            sendMessage();
          }
        }}
        className="flex-1 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        type="button"
        onClick={sendMessage}
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-lg"
      >
        <FaPaperPlane />
      </button>
    </div>
  );
}

export default ChatInput;