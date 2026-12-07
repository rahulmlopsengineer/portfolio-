"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { ArrowUp, Bot, MessageCircle, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

const suggestions = ["Tell me about Rahul’s projects", "I have an idea to discuss", "What can you build with AI?"];

export default function PortfolioChat({ open, onClose }: { open: boolean; onClose: () => void }): ReactNode {
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });
  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    void sendMessage({ text });
    setInput("");
  };

  const sendSuggestion = (text: string): void => {
    if (busy) return;
    void sendMessage({ text });
  };

  if (!open) return null;

  return (
    <section className="portfolio-chat" role="dialog" aria-modal="false" aria-label="Chat with Rahul’s portfolio assistant">
      <header className="portfolio-chat__header">
        <span className="portfolio-chat__avatar"><Bot size={19} aria-hidden="true" /></span>
        <div className="min-w-0 flex-1">
          <h2 className="portfolio-chat__title">Rahul’s assistant</h2>
          <p className="portfolio-chat__presence"><span /> Here to help</p>
        </div>
        <button className="portfolio-chat__icon-button" type="button" onClick={onClose} aria-label="Close chat"><X size={19} /></button>
      </header>

      <div className="portfolio-chat__body" ref={scrollRef} aria-live="polite" aria-relevant="additions text">
        {messages.length === 0 ? (
          <>
            <div className="portfolio-chat__welcome-icon"><Sparkles size={24} /></div>
            <h3 className="portfolio-chat__welcome-title">Hi! What would you like to know?</h3>
            <p className="portfolio-chat__welcome-copy">Ask about Rahul’s work or share a project idea. I’ll help you find a useful next step.</p>
            <div className="portfolio-chat__suggestions" aria-label="Suggested questions">
              {suggestions.map((suggestion, index) => (
                <button className={index === 1 ? "portfolio-chat__suggestion portfolio-chat__suggestion--featured" : "portfolio-chat__suggestion"} key={suggestion} type="button" onClick={() => sendSuggestion(suggestion)} disabled={busy}>
                  {index === 0 ? <MessageCircle size={16} /> : <ArrowUp size={16} />}
                  <span>{suggestion}</span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="portfolio-chat__messages">
            {messages.map((message) => {
              const text = message.parts.filter((part) => part.type === "text").map((part) => part.text).join("");
              if (!text) return null;
              return <div key={message.id} className={`portfolio-chat__message portfolio-chat__message--${message.role}`}>{text}</div>;
            })}
            {busy && <p className="portfolio-chat__typing"><span /><span /><span /><span className="sr-only">Assistant is responding</span></p>}
          </div>
        )}
        {error && <p className="portfolio-chat__error" role="status">The assistant couldn’t connect to Groq. Check GROQ_API_KEY and GROQ_MODEL in .env, then restart the dev server.</p>}
      </div>

      <form className="portfolio-chat__composer" onSubmit={submit}>
        <label className="sr-only" htmlFor="portfolio-chat-input">Message Rahul’s assistant</label>
        <textarea
          id="portfolio-chat-input"
          ref={inputRef}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); event.currentTarget.form?.requestSubmit(); } }}
          placeholder="Ask about Rahul’s work or share an idea…"
          rows={1}
          maxLength={3000}
          disabled={busy}
        />
        <button type="submit" aria-label="Send message" disabled={!input.trim() || busy}><ArrowUp size={19} /></button>
      </form>
      <p className="portfolio-chat__privacy">Messages are sent to Groq to generate replies. Please don’t share sensitive information.</p>
    </section>
  );
}
