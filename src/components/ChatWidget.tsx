import { useEffect, useRef, useState, type FormEvent } from "react";
import { IconMessageCircle, IconSend, IconX } from "@tabler/icons-react";

import { content } from "@/data/site";
import {
  appendChatMessage,
  getChatMessages,
  type ChatMessage,
} from "@/lib/storage";

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    getChatMessages(),
  );
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, open]);

  const sendMessage = (event: FormEvent) => {
    event.preventDefault();
    const text = message.trim();
    if (!text) return;

    setMessage("");
    setMessages((current) => [
      ...current,
      appendChatMessage({ role: "user", text }),
    ]);

    window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        appendChatMessage({ role: "assistant", text: content.chat.reply }),
      ]);
    }, 650);
  };

  return (
    <div className="chat-widget">
      {open && (
        <div className="chat-panel">
          <div className="chat-header">
            <div>
              <strong>{content.chat.title}</strong>
              <span>{content.chat.subtitle}</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar chat"
            >
              <IconX size={19} />
            </button>
          </div>
          <div className="chat-body">
            <div className="chat-bubble">{content.chat.greeting}</div>
            {messages.map((item) => (
              <div
                className={
                  item.role === "user" ? "chat-bubble user" : "chat-bubble"
                }
                key={item.id}
              >
                {item.text}
              </div>
            ))}
            <div ref={endRef} />
          </div>
          <form className="chat-input" onSubmit={sendMessage}>
            <input
              aria-label="Escribe un mensaje"
              placeholder={content.chat.placeholder}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
            <button type="submit" aria-label="Enviar mensaje">
              <IconSend size={19} />
            </button>
          </form>
        </div>
      )}
      <button
        className="chat-launcher"
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Cerrar chat" : "Abrir chat"}
      >
        {open ? <IconX size={24} /> : <IconMessageCircle size={27} />}
      </button>
    </div>
  );
}
