import { useState, useEffect } from "react";
import axios from "axios";
import './Chat.css';
export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const token = localStorage.getItem("token");

  // Fetch chat history
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get("http://localhost:3000/chat/history", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setMessages(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    if (token) fetchHistory();
  }, [token]);

  const sendMessage = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/chat",
        { message: input },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessages(res.data.chat.messages);
      setInput("");
    } catch (err) {
      console.error(err);
      alert("Error sending message");
    }
  };

  return (
    <div style={{ padding: "20px" }} className="chat-bot">
      <h2>Chat with AI</h2>
      <div className="chat-history">
        {messages.length > 0 && messages.map((m, i) => (
          <div
            key={i}
            className={`chat-message ${m.role === "user" ? "user" : "ai"}`}
          >
            <b>{m.role}:</b> {m.content}
          </div>
        ))}
      </div>
      <form onSubmit={sendMessage}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}
