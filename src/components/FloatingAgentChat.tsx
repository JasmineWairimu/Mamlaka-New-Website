import { MessageCircle, Send, X } from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';

const PANEL_ID = 'mamlaka-agent-chat-panel';

type Props = {
  onTalkToTeam: () => void;
};

type ChatMessage = {
  id: string;
  from: 'agent' | 'visitor';
  text: string;
};

const AGENT_GREETING =
  'Hi, I\'m on the Mamlaka team. Ask about products, pricing, or onboarding and a real specialist will follow up.';

export function FloatingAgentChat({ onTalkToTeam }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'welcome', from: 'agent', text: AGENT_GREETING },
  ]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const t = window.setTimeout(() => inputRef.current?.focus(), 120);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(t);
    };
  }, [open]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    setMessages((prev) => [
      ...prev,
      { id: `v-${Date.now()}`, from: 'visitor', text: trimmed },
      {
        id: `a-${Date.now()}`,
        from: 'agent',
        text: 'Thanks, we\'ll connect you with a specialist shortly. You can also share your details on our onboarding form.',
      },
    ]);
    setDraft('');
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(draft);
  };

  return (
    <div className={`floating-agent-chat${open ? ' is-open' : ''}`}>
      {open && (
        <div
          id={PANEL_ID}
          className="floating-agent-chat-panel"
          role="dialog"
          aria-label="Chat with a Mamlaka agent"
        >
          <header className="floating-agent-chat-header">
            <div>
              <p className="floating-agent-chat-title">Chat with an agent</p>
              <p className="floating-agent-chat-status">
                <span className="floating-agent-chat-status-dot" aria-hidden="true" />
                Typically replies within one business day
              </p>
            </div>
            <button
              type="button"
              className="floating-agent-chat-close"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              <X size={18} />
            </button>
          </header>

          <div className="floating-agent-chat-thread" aria-live="polite">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`floating-agent-chat-bubble floating-agent-chat-bubble--${msg.from}`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="floating-agent-chat-quick">
            <button type="button" onClick={() => sendMessage('I want to learn about your products')}>
              Products
            </button>
            <button type="button" onClick={() => sendMessage('Help me get started with onboarding')}>
              Get started
            </button>
          </div>

          <form className="floating-agent-chat-form" onSubmit={onSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type your question…"
              autoComplete="off"
              aria-label="Your message"
            />
            <button type="submit" aria-label="Send message">
              <Send size={18} />
            </button>
          </form>

          <button type="button" className="floating-agent-chat-cta" onClick={onTalkToTeam}>
            Share details with our team
          </button>
        </div>
      )}

      <button
        type="button"
        className="floating-agent-chat-fab"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={PANEL_ID}
        aria-label={open ? 'Close chat with an agent' : 'Chat with an agent'}
      >
        <span className="floating-agent-chat-fab-label">Chat with an agent</span>
        {open ? <X size={20} strokeWidth={2.4} aria-hidden="true" /> : <MessageCircle size={22} strokeWidth={2.2} aria-hidden="true" />}
      </button>
    </div>
  );
}
