import React, { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, RotateCcw, Send, X } from 'lucide-react';
import { MiniAbdullahAvatar } from './MiniAbdullahAvatar';
import type { MiniAbdullahExpression } from './MiniAbdullahAvatar';
import { CLIENT_INTENT_PATTERN, ChatLeadForm } from './ChatLeadForm';
import { OPEN_CHAT_EVENT, type OpenChatDetail } from '../lib/chatEvents';

const MAX_CHAT_MESSAGE_LENGTH = 1600;
const CHAT_TIMEOUT_MS = 30000;
const DEFAULT_CHAT_ERROR = 'Oops, my brain froze for a second. Try again?';

const getMessageExpression = (text: string): MiniAbdullahExpression => {
  if (/\b(thanks?|thank you|awesome|great|love|amazing|well done|congrats|happy|shukriya|shukria|jazakallah|zabardast|kamaal|wah)\b/i.test(text)) {
    return 'happy';
  }
  if (/\b(sad|stuck|frustrat(?:ed|ing)|worried|upset|sorry|problem|issue|fail(?:ed|ure)?|difficult|confus(?:ed|ing)|help me)\b/i.test(text)) {
    return 'empathetic';
  }
  if (/\?|\b(what|how|why|when|where|who|which|can|could|would|tell me|explain)\b/i.test(text)) {
    return 'curious';
  }
  return 'friendly';
};

interface ChatMessage {
  id: number;
  role: 'user' | 'assistant';
  text: string;
  isWelcome?: boolean;
}

interface ChatResponse {
  reply?: string;
  error?: string;
}

/** Browser hints for the server's audience layer. Used for tone only, never stored. */
const getVisitorHints = () => {
  try {
    return {
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      language: navigator.language,
    };
  } catch {
    return {};
  }
};

/** Pakistani visitors get the full little-brother voice; everyone else a cleaner English one. */
const isLocalVisitor = (): boolean => {
  const { timeZone, language } = getVisitorHints();
  return timeZone === 'Asia/Karachi' || (language ?? '').toLowerCase().startsWith('ur');
};

const COPY = {
  local: {
    welcome:
      'Assalam o Alaikum! I’m Mini Abdullah, Abdullah bhai’s little brother (the pixel version). Ask me about his projects, his studies, or how to reach him. I know all his secrets… well, the public ones.',
    suggestions: ['What’s Abdullah bhai studying?', 'Show me his best project', 'How do I reach him?'],
    placeholder: 'Ask me anything, bhai…',
    status: {
      thinking: 'Soch raha hoon…',
      curious: 'Hmm, sun raha hoon…',
      empathetic: 'Koi baat nahi, I’m here',
      happy: 'Shabash!',
      idle: 'Abdullah bhai’s little brother',
    },
    launcher: 'Say salam!',
  },
  international: {
    welcome:
      'Hi there! I’m Mini Abdullah, the pixel-sized little brother of Abdullah, who built this site. Ask me about his projects, what he can build for you, or how to get in touch.',
    suggestions: ['Show me his best project', 'Is he available for freelance work?', 'What tech does he use?'],
    placeholder: 'Ask me anything…',
    status: {
      thinking: 'Thinking…',
      curious: 'Listening…',
      empathetic: 'I’m here to help',
      happy: 'Glad to help!',
      idle: 'Abdullah’s little brother',
    },
    launcher: 'Ask me!',
  },
};

const getCopy = () => (isLocalVisitor() ? COPY.local : COPY.international);

const createWelcomeMessage = (): ChatMessage => ({
  id: 0,
  role: 'assistant',
  isWelcome: true,
  text: getCopy().welcome,
});

const renderMessageText = (text: string) => {
  const urlPattern = /(https?:\/\/[^\s<]+)/g;
  const segments = text.split(urlPattern);

  return segments.map((segment, index) => {
    if (!/^https?:\/\//i.test(segment)) {
      return <React.Fragment key={index}>{segment}</React.Fragment>;
    }

    const url = segment.replace(/[),.!?]+$/, '');
    const trailingText = segment.slice(url.length);

    return (
      <React.Fragment key={index}>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="break-all text-[var(--text)] underline decoration-[var(--accent)] underline-offset-2 hover:opacity-85"
        >
          {url}
          <span className="visually-hidden"> (opens in new tab)</span>
        </a>
        {trailingText}
      </React.Fragment>
    );
  });
};

export const MiniAbdullahChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([createWelcomeMessage()]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [expression, setExpression] = useState<MiniAbdullahExpression>('friendly');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [failedPrompt, setFailedPrompt] = useState<string | null>(null);
  const sendingRef = useRef(false);
  /** In-chat "message Abdullah" form: offered after client-type questions or on request. */
  const [leadState, setLeadState] = useState<'hidden' | 'offered' | 'sent' | 'dismissed'>('hidden');
  const openedAtRef = useRef(0);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const abortRef = useRef<AbortController | null>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      abortRef.current?.abort();
    };
  }, []);

  // Other parts of the page (e.g. project pages) can open the chat with a suggested question.
  useEffect(() => {
    const handleOpen = (event: Event) => {
      const question = (event as CustomEvent<OpenChatDetail>).detail?.question;
      if (typeof question === 'string' && question.length <= MAX_CHAT_MESSAGE_LENGTH) setInput(question);
      setIsOpen(true);
    };
    window.addEventListener(OPEN_CHAT_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, handleOpen);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    if (!openedAtRef.current) openedAtRef.current = Date.now();
    inputRef.current?.focus();
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'end',
    });
  }, [messages, isSending, errorMessage, prefersReducedMotion]);

  const sendMessage = async (rawText: string, retry = false) => {
    const text = rawText.trim();
    if (!text || text.length > MAX_CHAT_MESSAGE_LENGTH || sendingRef.current) return;

    sendingRef.current = true;
    setIsSending(true);
    const replyExpression = getMessageExpression(text);
    setExpression(replyExpression);
    const thinkingTimer = window.setTimeout(() => setExpression('thinking'), 550);
    setErrorMessage(null);
    setFailedPrompt(null);
    setInput('');

    const userMessage: ChatMessage = {
      id: Date.now(),
      role: 'user',
      text,
    };
    if (!retry) {
      setMessages((currentMessages) => [...currentMessages, userMessage]);
    }

    const historySource = retry ? messages.slice(0, -1) : messages;
    const history = historySource
      .filter((message) => !message.isWelcome)
      .map((message) => ({
        role: message.role === 'assistant' ? ('model' as const) : ('user' as const),
        text: message.text,
      }));

    while (history.length > 0 && history[history.length - 1].role !== 'model') {
      history.pop();
    }

    const boundedHistory = history.slice(-7);
    if (boundedHistory[0]?.role === 'model') boundedHistory.shift();
    const conversation = [...boundedHistory, { role: 'user' as const, text }];

    const controller = new AbortController();
    abortRef.current = controller;
    const timeoutId = window.setTimeout(() => controller.abort(), CHAT_TIMEOUT_MS);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: conversation, hints: getVisitorHints() }),
        signal: controller.signal,
      });

      // Timeouts, gateway errors and missing local API routes return non-JSON bodies.
      const isJson = (response.headers.get('content-type') ?? '').includes('application/json');
      const result: ChatResponse = isJson ? await response.json().catch(() => ({})) : {};
      if (!response.ok || !result.reply) {
        throw new Error(result.error || DEFAULT_CHAT_ERROR);
      }

      setMessages((currentMessages) => [
        ...currentMessages,
        { id: Date.now() + 1, role: 'assistant', text: result.reply! },
      ]);
      setExpression(replyExpression === 'empathetic' ? 'empathetic' : 'happy');
      if (CLIENT_INTENT_PATTERN.test(text)) {
        setLeadState((state) => (state === 'hidden' ? 'offered' : state));
      }
    } catch (error) {
      if (!isMountedRef.current) return;
      const timedOut = error instanceof DOMException && error.name === 'AbortError';
      setErrorMessage(
        timedOut
          ? 'That took way too long. Try again?'
          : error instanceof Error && error.message
            ? error.message
            : DEFAULT_CHAT_ERROR,
      );
      setFailedPrompt(text);
      setExpression('empathetic');
    } finally {
      window.clearTimeout(timeoutId);
      window.clearTimeout(thinkingTimer);
      if (abortRef.current === controller) abortRef.current = null;
      sendingRef.current = false;
      setIsSending(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handleInputKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      void sendMessage(input);
    }
  };

  const resetConversation = () => {
    setMessages([createWelcomeMessage()]);
    setErrorMessage(null);
    setFailedPrompt(null);
    setInput('');
    setExpression('friendly');
    setLeadState('hidden');
  };

  const handleLeadSent = (name: string) => {
    const local = isLocalVisitor();
    setLeadState('sent');
    setExpression('happy');
    setMessages((currentMessages) => [
      ...currentMessages,
      {
        id: Date.now() + 2,
        role: 'assistant',
        text: local
          ? `Done, ${name}! Your message is in Abdullah bhai’s inbox. He’ll reply to your email soon. 🙌`
          : `Done, ${name}! Your message is in Abdullah’s inbox, and he’ll reply to your email soon.`,
      },
    ]);
  };

  const leadDraft = messages
    .filter((message) => message.role === 'user')
    .slice(-3)
    .map((message) => message.text)
    .join('\n');

  const copy = getCopy();
  const suggestedQuestions = copy.suggestions;
  const currentExpression = expression;

  return (
    // framer-motion lives only in this lazily loaded chunk, not the main bundle.
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
    <div className="no-print fixed bottom-5 right-4 z-[60] sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {isOpen && (
          <m.section
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            id="mini-abdullah-chat-panel"
            role="dialog"
            aria-modal="false"
            aria-labelledby="mini-abdullah-chat-title"
            className="absolute bottom-[calc(100%+0.75rem)] right-0 flex h-[min(38rem,calc(100dvh-7rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] shadow-2xl shadow-black/70"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-1)] px-4 py-3.5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)]">
                  <MiniAbdullahAvatar expression={currentExpression} className="h-full w-full" />
                </div>
                <div className="min-w-0">
                  <h2 id="mini-abdullah-chat-title" className="truncate text-sm font-semibold text-[var(--text)]">
                    Mini Abdullah
                  </h2>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" aria-hidden="true" />
                    {isSending && expression === 'thinking'
                      ? copy.status.thinking
                      : expression === 'curious'
                        ? copy.status.curious
                        : expression === 'empathetic'
                          ? copy.status.empathetic
                          : expression === 'happy'
                            ? copy.status.happy
                            : copy.status.idle}
                  </p>
                </div>
              </div>
              <div className="ml-3 flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={resetConversation}
                  disabled={isSending}
                  aria-label="Start a new conversation"
                  title="New conversation"
                  className="flex h-11 w-11 items-center justify-center rounded-md text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--text)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close Mini Abdullah chat"
                  className="flex h-11 w-11 items-center justify-center rounded-md text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              className="flex-1 space-y-4 overflow-y-auto px-4 py-5"
              role="log"
              aria-label="Conversation with Mini Abdullah"
              aria-live="polite"
              aria-relevant="additions text"
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-end gap-2.5 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.role === 'assistant' && (
                    <div className="mb-0.5 h-7 w-7 shrink-0 overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface-2)]">
                      <MiniAbdullahAvatar expression={currentExpression} className="h-full w-full" />
                    </div>
                  )}
                  <div
                    className={`max-w-[84%] whitespace-pre-wrap break-words rounded-lg px-3.5 py-3 text-sm leading-relaxed ${
                      message.role === 'user'
                        ? 'rounded-br-sm bg-[var(--accent)] font-medium text-[var(--accent-ink)]'
                        : 'rounded-bl-sm border border-[var(--border)] bg-[var(--surface-1)] text-[var(--text)]'
                    }`}
                  >
                    {renderMessageText(message.text)}
                  </div>
                </div>
              ))}

              {messages.length === 1 && !isSending && (
                <div className="ml-9 flex flex-wrap gap-2">
                  {suggestedQuestions.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => void sendMessage(question)}
                      className="rounded-pill border border-[var(--border)] bg-[var(--surface-1)] px-3 py-2 text-left text-xs text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              )}

              {leadState === 'offered' && !isSending && (
                <ChatLeadForm
                  draft={leadDraft}
                  openedAt={openedAtRef.current || Date.now()}
                  isLocal={isLocalVisitor()}
                  onSent={handleLeadSent}
                  onDismiss={() => setLeadState('dismissed')}
                />
              )}

              {isSending && (
                <div className="flex items-end gap-2.5">
                  <div className="h-7 w-7 shrink-0 overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface-2)]">
                    <MiniAbdullahAvatar expression="thinking" className="h-full w-full" />
                  </div>
                  <div
                    className="flex items-center gap-1 rounded-lg rounded-bl-sm border border-[var(--border)] bg-[var(--surface-1)] px-4 py-3.5"
                    aria-label="Mini Abdullah is replying"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] status-dot-pulse" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] status-dot-pulse [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] status-dot-pulse [animation-delay:300ms]" />
                  </div>
                </div>
              )}

              {errorMessage && (
                <div
                  className="ml-9 rounded-md border border-rose-400/25 bg-rose-500/10 px-3.5 py-3 text-xs leading-relaxed text-rose-100"
                  role="alert"
                >
                  <p>{errorMessage}</p>
                  {failedPrompt && (
                    <button
                      type="button"
                      onClick={() => void sendMessage(failedPrompt, true)}
                      className="mt-2 font-semibold text-rose-200 underline underline-offset-2 hover:text-white"
                    >
                      Try again
                    </button>
                  )}
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="border-t border-[var(--border)] bg-[var(--surface-1)] p-3.5">
              <form
                onSubmit={handleSubmit}
                className="flex items-end gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] p-2 focus-within:border-[var(--accent)]"
              >
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleInputKeyDown}
                  maxLength={MAX_CHAT_MESSAGE_LENGTH}
                  rows={1}
                  aria-label="Ask Mini Abdullah a question"
                  placeholder={copy.placeholder}
                  className="max-h-24 min-h-10 flex-1 resize-y bg-transparent px-2 py-2 text-sm leading-5 text-[var(--text)] placeholder:text-[var(--text-faint)] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isSending}
                  aria-label="Send message"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[var(--accent)] text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-strong)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
              <div className="mt-2 flex items-center justify-between px-1 text-xs text-[var(--text-muted)]">
                <span>
                  Virtual assistant · can make mistakes
                  {(leadState === 'hidden' || leadState === 'dismissed') && (
                    <>
                      {' · '}
                      <button
                        type="button"
                        onClick={() => setLeadState('offered')}
                        className="font-medium text-[var(--accent)] underline-offset-2 hover:underline"
                      >
                        Message Abdullah
                      </button>
                    </>
                  )}
                </span>
                <span className="type-mono text-xs">{input.length}/{MAX_CHAT_MESSAGE_LENGTH}</span>
              </div>
            </div>
          </m.section>
        )}
      </AnimatePresence>

      <button
        ref={toggleButtonRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="mini-abdullah-chat-panel"
        className="group flex min-h-[48px] items-center gap-2.5 rounded-pill border border-[var(--border-strong)] bg-[var(--surface-2)] p-1.5 text-left sm:pr-4 shadow-xl shadow-black/50 transition-[background-color,border-color,transform] duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:border-[var(--accent)] active:scale-[0.97]"
      >
        <span className="relative block h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--bg)]">
          <MiniAbdullahAvatar expression="friendly" className="h-full w-full" />
          <span
            aria-hidden="true"
            className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[var(--surface-2)] bg-[var(--success)]"
          />
        </span>
        <span className="hidden flex-col sm:flex">
          <span className="text-xs font-semibold text-[var(--text)]">Mini Abdullah</span>
          <span className="mt-0.5 flex items-center gap-1 text-xs text-[var(--text-muted)]">
            <MessageCircle className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
            {copy.launcher}
          </span>
        </span>
        {/* Name on small screens, where the text above is hidden, plus the action. */}
        <span className="visually-hidden sm:hidden">Mini Abdullah</span>
        <span className="visually-hidden">{isOpen ? ', close chat' : ', open chat'}</span>
        <ArrowUpRight
          aria-hidden="true"
          className="ml-0.5 hidden h-3.5 w-3.5 text-[var(--text-muted)] transition-transform sm:block duration-[var(--dur-fast)] group-hover:translate-x-0.5 group-hover:text-[var(--text)]"
        />
      </button>
    </div>
    </MotionConfig>
    </LazyMotion>
  );
};
