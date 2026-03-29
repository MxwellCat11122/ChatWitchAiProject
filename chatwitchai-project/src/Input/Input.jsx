import { useState, useEffect, useRef } from "react";
import "./Input.less";

const isMac = /mac|iphone|ipad|ipod/i.test(navigator.userAgent)

export default function Input({ onSend, onNewChat, disabled }) {
  const [inputText, setInputText] = useState("");
  const inputRef = useRef(null)
  const onNewChatRef = useRef(onNewChat)
  const onSendRef = useRef(onSend)

  useEffect(() => { onNewChatRef.current = onNewChat }, [onNewChat])
  useEffect(() => { onSendRef.current = onSend }, [onSend])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.code === 'Enter') {
        const value = inputRef.current?.value.trim()
        if (value) {
          onSendRef.current(value)
          setInputText("")
        }
        return
      }
      if (e.altKey && e.code === 'KeyN') {
        e.preventDefault()
        setInputText("")
        onNewChatRef.current()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputText.trim() || disabled) return;
    onSend(inputText);
    setInputText("");
  };

  return (
    <form onSubmit={handleSubmit} className="input-form">
      <textarea
        ref={inputRef}
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Введите сообщение..."
        disabled={disabled}
      />
      <button
        onClick={() => { setInputText(""); onNewChat(); }}
        className="new-chat"
        disabled={disabled}
      >
        <b>Новый чат</b>
        {'(' + (isMac ? 'command' : 'Alt') + ' + N)'}
      </button>
      <button
        type="submit"
        disabled={disabled}
      >
        {disabled ? "Отправка..." : <b>Отправить</b>}
        {!disabled && ' (' + (isMac ? 'Enter' : "Ctrl") + ' + Enter)'}
      </button>
    </form>
  );
}