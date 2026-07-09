import { useDispatch, useSelector } from "react-redux";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import api from "../services/api";

import {
  addChatMessage,
  setLoading,
  setFormData,
} from "../redux/interactionSlice";

function AIAssistant() {
  console.log("AIAssistant Rendered");

  const dispatch = useDispatch();

  const messages = useSelector(
    (state) => state.interaction.chatMessages
  );

  const loading = useSelector(
    (state) => state.interaction.loading
  );

  const handleSend = async (text) => {
    console.log("Send Button Clicked");
    console.log("Message:", text);

    if (!text.trim()) return;

    dispatch(
      addChatMessage({
        sender: "user",
        message: text,
      })
    );

    dispatch(setLoading(true));

    try {
      const response = await api.post("/interaction/chat", {
        message: text,
      });

      console.log("Backend Response:", response.data);

      dispatch(
        setFormData({
          hcpName: response.data.doctor || "",
          hospital: response.data.hospital || "",
          speciality: response.data.speciality || "",
          products: Array.isArray(response.data.products)
            ? response.data.products.join(", ")
            : response.data.products || "",
          discussion: response.data.discussion || "",
          followUp: response.data.follow_up || "",
          nextVisit: response.data.next_visit || "",
        })
      );

      dispatch(
        addChatMessage({
          sender: "ai",
          message: `✅ Interaction Extracted

Doctor: ${response.data.doctor || "N/A"}

Hospital: ${response.data.hospital || "N/A"}

Products: ${
            Array.isArray(response.data.products)
              ? response.data.products.join(", ")
              : response.data.products || "N/A"
          }

Follow Up: ${response.data.follow_up || "N/A"}

Next Visit: ${response.data.next_visit || "N/A"}`,
        })
      );
    } catch (error) {
     console.log(error);
console.log(error.response);
console.log(error.response?.data);
console.log(error.message);

      dispatch(
        addChatMessage({
          sender: "ai",
          message:
            "❌ Failed to connect to the backend. Please check if FastAPI is running.",
        })
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="bg-white rounded-xl shadow h-full flex flex-col">

      <div className="bg-blue-600 text-white p-4 rounded-t-xl">
        <h2 className="text-xl font-bold">🤖 AI Assistant</h2>

        <p className="text-sm opacity-90">
          Chat-based interaction logging
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-3">

        {messages.map((msg, index) => (
          <ChatMessage
            key={index}
            sender={msg.sender}
            message={msg.message}
          />
        ))}

        {loading && (
          <div className="text-gray-500 italic">
            🤖 AI is analyzing the interaction...
          </div>
        )}

      </div>

      <ChatInput onSend={handleSend} />

    </div>
  );
}

export default AIAssistant;