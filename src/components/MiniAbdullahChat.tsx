import React, { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, RotateCcw, Send, X } from 'lucide-react';
import { MiniAbdullahAvatar } from './MiniAbdullahAvatar';
import type { MiniAbdullahExpression } from './MiniAbdullahAvatar';

const MAX_CHAT_MESSAGE_LENGTH = 1600;

const getMessageExpression = (text: string): MiniAbdullahExpression => {
  if (/\b(thanks?|thank you|awesome|great|love|amazing|well done|congrats|happy)\b/i.test(text)) {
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

const createWelcomeMessage = (): ChatMessage => ({
  id: 0,
  role: 'assistant',
  isWelcome: true,
  text: 'Hey! I’m Mini Abdullah, Abdullah’s friendly virtual sidekick. Ask me about his studies, projects, skills, or how to get in touch!',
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
          className="break-all text-cyan-300 underline decoration-cyan-300/40 underline-offset-2 hover:text-cyan-200"
        >
          {url}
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
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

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
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isSending, errorMessage]);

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
        role: message.role === 'assistant' ? 'model' as const : 'user' as const,
        text: message.text,
      }));

    while (history.length > 0 && history[history.length - 1].role !== 'model') {
      history.pop();
    }

    const boundedHistory = history.slice(-7);
    if (boundedHistory[0]?.role === 'model') boundedHistory.shift();
    const conversation = [...boundedHistory, { role: 'user' as const, text }];

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: conversation }),
      });

      const result: ChatResponse = await response.json();
      if (!response.ok || !result.reply) {
        throw new Error(result.error || 'Mini Abdullah couldn’t answer just now. Please try again.');
      }

      setMessages((currentMessages) => [
        ...currentMessages,
        { id: Date.now() + 1, role: 'assistant', text: result.reply! },
      ]);
      setExpression(replyExpression === 'empathetic' ? 'empathetic' : 'happy');
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Mini Abdullah couldn’t answer just now. Please try again.');
      setFailedPrompt(text);
      setExpression('empathetic');
    } finally {
      window.clearTimeout(thinkingTimer);
      sendingRef.current = false;
      setIsSending(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handleInputKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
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
  };

  const suggestedQuestions = [
    'What is Muhammad studying?',
    'Tell me about his projects.',
    'How can I contact him?',
  ];
  const currentExpression = expression;

  return (
    <div className="fixed bottom-5 right-4 z-[60] sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            id="mini-abdullah-chat-panel"
            role="dialog"
            aria-modal="false"
            aria-labelledby="mini-abdullah-chat-title"
            className="absolute bottom-[calc(100%+0.75rem)] right-0 flex h-[min(38rem,calc(100dvh-7rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-white/[0.12] bg-[#090d15] shadow-2xl shadow-black/60"
          >
            <header className="flex items-center justify-between border-b border-white/[0.08] bg-[#0d121d] px-4 py-3.5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#0876eb]">
                  <MiniAbdullahAvatar expression={currentExpression} className="h-full w-full" />
                </div>
                <div className="min-w-0">
                  <h2 id="mini-abdullah-chat-title" className="truncate text-sm font-bold text-white">
                    Mini Abdullah
                  </h2>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {isSending && expression === 'thinking'
                      ? 'Thinking…'
                      : expression === 'curious'
                        ? 'Listening closely…'
                        : expression === 'empathetic'
                          ? 'Here for you'
                          : expression === 'happy'
                            ? 'Happy to help!'
                            : 'Abdullah’s little sidekick'}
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
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close Mini Abdullah chat"
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>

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
                    <div className="mb-0.5 h-7 w-7 shrink-0 overflow-hidden rounded-lg border border-cyan-400/20 bg-[#0876eb]">
                      <MiniAbdullahAvatar expression={currentExpression} className="h-full w-full" />
                    </div>
                  )}
                  <div
                    className={`max-w-[84%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-3 text-[13px] leading-relaxed ${
                      message.role === 'user'
                        ? 'rounded-br-md bg-indigo-600/90 text-white'
                        : 'rounded-bl-md border border-white/[0.08] bg-white/[0.045] text-slate-200'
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
                      className="rounded-full border border-white/[0.09] bg-white/[0.025] px-3 py-2 text-left text-xs text-slate-300 transition-colors hover:border-cyan-400/30 hover:bg-cyan-400/[0.05] hover:text-cyan-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              )}

              {isSending && (
                <div className="flex items-end gap-2.5">
                  <div className="h-7 w-7 shrink-0 overflow-hidden rounded-lg border border-cyan-400/20 bg-[#0876eb]">
                    <MiniAbdullahAvatar expression="thinking" className="h-full w-full" />
                  </div>
                  <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-white/[0.08] bg-white/[0.045] px-4 py-3.5" aria-label="Mini Abdullah is replying">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300 [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300 [animation-delay:300ms]" />
                  </div>
                </div>
              )}

              {errorMessage && (
                <div className="ml-9 rounded-xl border border-rose-400/20 bg-rose-400/[0.06] px-3.5 py-3 text-xs leading-relaxed text-rose-100" role="alert">
                  <p>{errorMessage}</p>
                  {failedPrompt && (
                    <button
                      type="button"
                      onClick={() => void sendMessage(failedPrompt, true)}
                      className="mt-2 font-semibold text-rose-200 underline underline-offset-2 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                    >
                      Try again
                    </button>
                  )}
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="border-t border-white/[0.08] bg-[#0b1019] p-3.5">
              <form onSubmit={handleSubmit} className="flex items-end gap-2 rounded-2xl border border-white/[0.1] bg-[#070a10] p-2 focus-within:border-cyan-400/40">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleInputKeyDown}
                  maxLength={MAX_CHAT_MESSAGE_LENGTH}
                  rows={1}
                  aria-label="Ask Mini Abdullah a question"
                  placeholder="Ask me something…"
                  className="max-h-24 min-h-10 flex-1 resize-y bg-transparent px-2 py-2 text-sm leading-5 text-white placeholder:text-slate-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isSending}
                  aria-label="Send message"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-600 text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
              <div className="mt-2 flex items-center justify-between px-1 text-[10px] text-slate-500">
                <span>A virtual portfolio assistant. Replies may be imperfect.</span>
                <span>{input.length}/{MAX_CHAT_MESSAGE_LENGTH}</span>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        ref={toggleButtonRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="mini-abdullah-chat-panel"
        aria-label={isOpen ? 'Close Mini Abdullah chat' : 'Chat with Mini Abdullah'}
        className="group flex items-center gap-2.5 rounded-full border border-cyan-300/25 bg-[#101725] py-2 pl-2 pr-4 text-left shadow-xl shadow-black/35 transition-all hover:-translate-y-0.5 hover:border-cyan-300/45 hover:bg-[#151f30] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
      >
        <span className="relative block h-11 w-11 shrink-0 overflow-hidden rounded-full border border-cyan-300/40 bg-[#0876eb]">
          <MiniAbdullahAvatar expression="friendly" className="h-full w-full" />
          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#101725] bg-emerald-400" />
        </span>
        <span className="flex flex-col">
          <span className="text-xs font-bold text-white">Mini Abdullah</span>
          <span className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-400">
            <MessageCircle className="h-3 w-3 text-cyan-300" />
            Ask me anything
          </span>
        </span>
        <ArrowUpRight className="ml-1 h-3.5 w-3.5 text-cyan-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </button>
    </div>
  );
};
