import { useState } from "react";
import { askDeepSeek } from "../utils/api";
import Message from "../Message/Message";
import Input from "../Input/Input";
import useLocalStorage from "../hooks/useLocalStorage";
import "./Chat.less";

export default function Chat() {
  const [messages, setMessages] = useLocalStorage("chat_messages", []);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = (text) => {
    setMessages((prev) => [
      ...prev,
      { text, sender: "user" },
      { text: "Идет обработка...", sender: "bot", isTemp: true },
    ]);
    setIsLoading(true);

    askDeepSeek(text)
      .then((reply) => {
        setMessages((prev) => [
          ...prev.filter((msg) => !msg.isTemp),
          { text: reply, sender: "bot" },
        ]);
        setIsLoading(false);
      })
      .catch(() => {
        setMessages((prev) => prev.filter((msg) => !msg.isTemp));
        setIsLoading(false);
      });
  };

  const handleNewChat = () => {
    setMessages([]);
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <button className="new-chat-btn" onClick={handleNewChat}>
          Новый чат
        </button>
      </div>

      <div className="messages">
        {messages.map((msg, index) => (
          <Message
            key={index}
            index={index}
            text={msg.text}
            sender={msg.sender}
            isTemp={msg.isTemp}
          />
        ))}
      </div>

      <Input onSend={handleSend} onNewChat={handleNewChat} disabled={isLoading} />
    </div>
  );
}