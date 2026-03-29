import "./Message.less";

export default function Message({ text, sender, isTemp, index }) {
  const wrapperClass =
    sender === "user" ? "message_wrapper_user" : "message_wrapper_bot";

  const messageClass = sender === "user" ? "message_user" : "message_bot";

  return (
    <div
      className={wrapperClass}
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <div className={`${messageClass} ${isTemp ? "temp-message" : ""}`}>
        {text}
        {isTemp && <div className="typing-indicator">...</div>}
      </div>
    </div>
  );
}