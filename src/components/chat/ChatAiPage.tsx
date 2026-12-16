import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  SquarePen,
  Search,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  User,
  Palette,
  Code2,
  ArrowLeft,
  ArrowUp,
  Square,
  Mic,
  MicOff,
  Copy,
  Check,
  ThumbsUp,
  ThumbsDown,
  Volume2,
  VolumeX,
  RotateCcw,
  Trash2,
  Menu,
  X,
  Brain,
  Globe,
  MessageSquare,
} from 'lucide-react';
import { personalBio } from '../../data';
import { MarkdownContent } from './MarkdownContent';
import portraitImg from '../../assets/images/hero_portrait_suit_1785661247796.jpg';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: number;
  error?: boolean;
  feedback?: 'up' | 'down' | null;
}

interface ChatConversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  updatedAt: number;
}

interface ChatAiPageProps {
  onBackToPortfolio: () => void;
}

const STORAGE_KEY = 'basith_ai_conversations_v1';

const SUGGESTION_PROMPTS = [
  {
    id: 'founder',
    icon: Sparkles,
    label: 'Who is the founder of xyonify & Shopcart?',
    prompt: 'Who is the founder of xyonify and Shopcart? Tell me about Abdul Basith MM.',
  },
  {
    id: 'services',
    icon: Palette,
    label: 'Explore Abdul Basith’s web & design services',
    prompt: 'What services does Abdul Basith MM offer in web development, graphic design, and motion?',
  },
  {
    id: 'malayalam',
    icon: Globe,
    label: 'മലയാളത്തിൽ സംസാരിക്കാം (Chat in Malayalam)',
    prompt: 'Hi! മലയാളത്തിൽ അബ്ദുൽ ബാസിത് എം എം നെ കുറിച്ച് പറയാമോ?',
  },
];

function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function createEmptyConversation(): ChatConversation {
  return {
    id: createId(),
    title: 'New chat',
    messages: [],
    updatedAt: Date.now(),
  };
}

function loadSavedConversations(): ChatConversation[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (c): c is ChatConversation =>
        c &&
        typeof c.id === 'string' &&
        typeof c.title === 'string' &&
        Array.isArray(c.messages)
    );
  } catch {
    return [];
  }
}

function deriveTitle(firstMessage: string): string {
  const cleaned = firstMessage.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= 36) return cleaned || 'New chat';
  return `${cleaned.slice(0, 36)}…`;
}

export const ChatAiPage: React.FC<ChatAiPageProps> = ({ onBackToPortfolio }) => {
  const [conversations, setConversations] = useState<ChatConversation[]>(() =>
    loadSavedConversations()
  );
  const [draftConversation, setDraftConversation] = useState<ChatConversation>(() =>
    createEmptyConversation()
  );
  const [activeId, setActiveId] = useState<string>(() => draftConversation.id);

  const [input, setInput] = useState('');
  const [thinkMode, setThinkMode] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);

  // Persist non-empty conversations in localStorage
  useEffect(() => {
    try {
      const nonEmpty = conversations.filter((c) => c.messages.length > 0).slice(0, 30);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nonEmpty));
    } catch {
      // Ignore quota errors
    }
  }, [conversations]);

  // Cancel any speech synthesis or active stream on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      recognitionRef.current?.stop();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const activeConversation = useMemo(() => {
    const found = conversations.find((c) => c.id === activeId);
    if (found) return found;
    return draftConversation;
  }, [conversations, activeId, draftConversation]);

  const filteredConversations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const sorted = [...conversations].sort((a, b) => b.updatedAt - a.updatedAt);
    if (!q) return sorted;
    return sorted.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.messages.some((m) => m.content.toLowerCase().includes(q))
    );
  }, [conversations, searchQuery]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (activeConversation.messages.length > 0) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [activeConversation.messages]);

  // Auto-resize textarea height cleanly
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 168)}px`;
  }, [input, activeConversation.messages.length]);

  const handleNewChat = () => {
    if (isStreaming) {
      abortRef.current?.abort();
      setIsStreaming(false);
    }
    const fresh = createEmptyConversation();
    setDraftConversation(fresh);
    setActiveId(fresh.id);
    setInput('');
    setMobileSidebarOpen(false);
    setTimeout(() => textareaRef.current?.focus(), 60);
  };

  const handleSelectConversation = (id: string) => {
    if (isStreaming) {
      abortRef.current?.abort();
      setIsStreaming(false);
    }
    setActiveId(id);
    setMobileSidebarOpen(false);
  };

  const handleDeleteConversation = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setConversations((prev) => prev.filter((c) => c.id !== id));
    fetch('/api/chat/reset', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ conversationId: id }),
    }).catch(() => {});

    if (activeId === id) {
      handleNewChat();
    }
  };

  const updateConversationMessages = (
    convId: string,
    titleIfNew: string,
    updater: (prevMessages: ChatMessage[]) => ChatMessage[]
  ) => {
    setConversations((prev) => {
      const exists = prev.some((c) => c.id === convId);
      if (exists) {
        return prev.map((c) =>
          c.id === convId
            ? {
                ...c,
                messages: updater(c.messages),
                updatedAt: Date.now(),
              }
            : c
        );
      }
      const nextMessages = updater([]);
      const created: ChatConversation = {
        id: convId,
        title: titleIfNew,
        messages: nextMessages,
        updatedAt: Date.now(),
      };
      return [created, ...prev];
    });
  };

  const sendMessage = async (
    rawText: string,
    options?: { isRegenerate?: boolean; baseMessages?: ChatMessage[] }
  ) => {
    const trimmed = rawText.trim();
    if (!trimmed || isStreaming) return;

    const convId = activeConversation.id;
    const priorMessages = options?.baseMessages ?? activeConversation.messages;
    const titleIfNew =
      priorMessages.length === 0 ? deriveTitle(trimmed) : activeConversation.title;

    const userMsg: ChatMessage = {
      id: createId(),
      role: 'user',
      content: trimmed,
      createdAt: Date.now(),
    };
    const assistantMsgId = createId();
    const assistantPlaceholder: ChatMessage = {
      id: assistantMsgId,
      role: 'assistant',
      content: '',
      createdAt: Date.now(),
    };

    const historyToSend = priorMessages
      .filter((m) => !m.error && m.content.trim().length > 0)
      .map((m) => ({ role: m.role, content: m.content }));

    updateConversationMessages(convId, titleIfNew, () => [
      ...priorMessages,
      ...(options?.isRegenerate ? [] : [userMsg]),
      assistantPlaceholder,
    ]);

    setActiveId(convId);
    if (!options?.isRegenerate) {
      setInput('');
    }
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversationId: convId,
          message: trimmed,
          history: historyToSend,
          thinkMode,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let errorText = '';
        try {
          const contentType = response.headers.get('content-type') || '';
          if (contentType.includes('application/json')) {
            const errJson = await response.json();
            if (errJson?.error) errorText = String(errJson.error);
          } else {
            const rawText = (await response.text()).trim();
            if (rawText && !rawText.startsWith('<')) {
              errorText = rawText.slice(0, 240);
            }
          }
        } catch {
          // ignore parse failure
        }

        if (!errorText) {
          if (response.status === 404) {
            errorText =
              'Chat API route (/api/chat) was not found. If deployed on Vercel, redeploy with the new api/ folder and set GEMINI_API_KEY in Environment Variables.';
          } else {
            errorText = `Unable to connect to Xyon AI (HTTP ${response.status}). Please try again.`;
          }
        }
        throw new Error(errorText);
      }

      if (!response.body) {
        const fallbackText = await response.text();
        const dataLines = fallbackText
          .replace(/\r\n/g, '\n')
          .split('\n')
          .filter((l) => l.startsWith('data: '));
        let parsedAccumulated = '';
        for (const line of dataLines) {
          try {
            const parsed = JSON.parse(line.slice(6));
            if (parsed.type === 'delta' && typeof parsed.text === 'string') {
              parsedAccumulated += parsed.text;
            } else if (parsed.type === 'error') {
              throw new Error(parsed.message || 'AI response interrupted.');
            }
          } catch (e) {
            if (e instanceof Error && !e.message.includes('JSON')) throw e;
          }
        }
        if (!parsedAccumulated.trim()) {
          throw new Error('Empty response received from Xyon AI. Please try again.');
        }
        updateConversationMessages(convId, titleIfNew, (msgs) =>
          msgs.map((m) =>
            m.id === assistantMsgId ? { ...m, content: parsedAccumulated } : m
          )
        );
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';

      const processRawEvent = (rawEvent: string) => {
        const line = rawEvent
          .split('\n')
          .find((l) => l.startsWith('data: '));
        if (!line) return;

        try {
          const parsed = JSON.parse(line.slice(6));
          if (parsed.type === 'delta' && typeof parsed.text === 'string') {
            accumulated += parsed.text;
            const snapshot = accumulated;
            updateConversationMessages(convId, titleIfNew, (msgs) =>
              msgs.map((m) =>
                m.id === assistantMsgId ? { ...m, content: snapshot } : m
              )
            );
          } else if (parsed.type === 'error') {
            throw new Error(parsed.message || 'AI response interrupted.');
          }
        } catch (parseErr) {
          if (
            parseErr instanceof Error &&
            parseErr.message !== 'Unexpected end of JSON input'
          ) {
            throw parseErr;
          }
        }
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, '\n');
        const events = buffer.split('\n\n');
        buffer = events.pop() ?? '';

        for (const rawEvent of events) {
          processRawEvent(rawEvent);
        }
      }

      if (buffer.trim()) {
        processRawEvent(buffer);
      }

      if (!accumulated.trim()) {
        updateConversationMessages(convId, titleIfNew, (msgs) =>
          msgs.map((m) =>
            m.id === assistantMsgId
              ? {
                  ...m,
                  content: 'I did not receive a response. Please try asking again.',
                  error: true,
                }
              : m
          )
        );
      }
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        // User stopped streaming cleanly
        updateConversationMessages(convId, titleIfNew, (msgs) =>
          msgs.map((m) =>
            m.id === assistantMsgId && !m.content.trim()
              ? { ...m, content: '_Generation stopped._' }
              : m
          )
        );
      } else {
        const msg =
          err instanceof Error
            ? err.message
            : 'Something went wrong. Please try again.';
        updateConversationMessages(convId, titleIfNew, (msgs) =>
          msgs.map((m) =>
            m.id === assistantMsgId ? { ...m, content: msg, error: true } : m
          )
        );
      }
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  };

  const handleStopStreaming = () => {
    abortRef.current?.abort();
    setIsStreaming(false);
  };

  const handleRegenerate = (assistantMessageId: string) => {
    if (isStreaming) return;
    const msgs = activeConversation.messages;
    const idx = msgs.findIndex((m) => m.id === assistantMessageId);
    if (idx <= 0) return;

    // Find preceding user message
    let userIdx = idx - 1;
    while (userIdx >= 0 && msgs[userIdx].role !== 'user') {
      userIdx--;
    }
    if (userIdx < 0) return;

    const userPrompt = msgs[userIdx].content;
    const baseMessages = msgs.slice(0, userIdx + 1);
    sendMessage(userPrompt, { isRegenerate: true, baseMessages });
  };

  const handleCopyMessage = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSpeakMessage = (id: string, text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speakingId === id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[*`#_>-]/g, ' ').replace(/\s+/g, ' ').trim();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    setSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  };

  const handleFeedback = (msgId: string, vote: 'up' | 'down') => {
    const convId = activeConversation.id;
    updateConversationMessages(convId, activeConversation.title, (msgs) =>
      msgs.map((m) =>
        m.id === msgId
          ? { ...m, feedback: m.feedback === vote ? null : vote }
          : m
      )
    );
  };

  const handleToggleVoice = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognitionCtor =
      (window as unknown as {
        SpeechRecognition?: new () => {
          lang: string;
          interimResults: boolean;
          onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
          onerror: (() => void) | null;
          onend: (() => void) | null;
          start: () => void;
          stop: () => void;
        };
        webkitSpeechRecognition?: new () => {
          lang: string;
          interimResults: boolean;
          onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
          onerror: (() => void) | null;
          onend: (() => void) | null;
          start: () => void;
          stop: () => void;
        };
      }).SpeechRecognition ||
      (window as unknown as {
        webkitSpeechRecognition?: new () => {
          lang: string;
          interimResults: boolean;
          onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
          onerror: (() => void) | null;
          onend: (() => void) | null;
          start: () => void;
          stop: () => void;
        };
      }).webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) return;

    const recognition = new SpeechRecognitionCtor();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript;
      if (transcript) {
        setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const hasMessages = activeConversation.messages.length > 0;

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#10110F] border-r border-white/[0.07] select-none">
      {/* Sidebar Top Brand & Controls */}
      <div className="flex items-center justify-between px-3.5 py-3.5">
        <button
          type="button"
          onClick={handleNewChat}
          className="font-brand text-base font-bold tracking-tight text-[#F5F5F3] hover:text-[#F0DB73] transition-colors flex items-center gap-1.5 cursor-pointer px-1.5 py-1"
        >
          <span>Xyon AI</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#C6DF6F]" />
        </button>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search chats"
            title="Search chats"
            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
              searchOpen
                ? 'bg-white/[0.09] text-[#F0DB73]'
                : 'text-[#9C9C97] hover:text-[#F5F5F3] hover:bg-white/[0.06]'
            }`}
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              setSidebarOpen(false);
              setMobileSidebarOpen(false);
            }}
            aria-label="Close sidebar"
            title="Collapse sidebar"
            className="w-8 h-8 rounded-lg text-[#9C9C97] hover:text-[#F5F5F3] hover:bg-white/[0.06] flex items-center justify-center transition-colors cursor-pointer"
          >
            <PanelLeftClose className="w-4 h-4 hidden lg:block" />
            <X className="w-4 h-4 lg:hidden" />
          </button>
        </div>
      </div>

      {/* Optional Search Box */}
      <AnimatePresence initial={false}>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden px-3 pb-2"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conversations..."
              className="w-full rounded-xl bg-[#1A1B19] border border-white/[0.08] focus:border-[#F0DB73]/50 px-3 py-2 text-xs text-[#F5F5F3] placeholder:text-[#7E7E78] outline-none"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Sidebar Actions (Matching ChatGPT Reference) */}
      <div className="px-2.5 space-y-0.5">
        <button
          type="button"
          onClick={handleNewChat}
          className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
            !hasMessages
              ? 'bg-white/[0.08] text-[#F5F5F3]'
              : 'text-[#C6C6C1] hover:bg-white/[0.05] hover:text-[#F5F5F3]'
          }`}
        >
          <SquarePen className="w-4 h-4 text-[#F0DB73]" />
          <span>New chat</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setMobileSidebarOpen(false);
            sendMessage(
              'Give me a complete overview of Abdul Basith MM, his ventures xyonify & Shopcart, and his skills.'
            );
          }}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-[#B5B5AF] hover:bg-white/[0.05] hover:text-[#F5F5F3] transition-colors cursor-pointer"
        >
          <User className="w-4 h-4 text-[#9C9C97]" />
          <span>About Basith</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setMobileSidebarOpen(false);
            sendMessage(
              'How can Abdul Basith MM help with graphic design, branding, and motion graphics?'
            );
          }}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-[#B5B5AF] hover:bg-white/[0.05] hover:text-[#F5F5F3] transition-colors cursor-pointer"
        >
          <Palette className="w-4 h-4 text-[#9C9C97]" />
          <span>Creative &amp; Design</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setMobileSidebarOpen(false);
            sendMessage(
              'Help me plan a modern website or React web app project.'
            );
          }}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-[#B5B5AF] hover:bg-white/[0.05] hover:text-[#F5F5F3] transition-colors cursor-pointer"
        >
          <Code2 className="w-4 h-4 text-[#9C9C97]" />
          <span>Web &amp; Code</span>
        </button>
      </div>

      {/* Recents List */}
      <div className="flex-1 overflow-y-auto px-2.5 mt-6 space-y-1">
        <div className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#7A7A74]">
          Recents
        </div>

        {filteredConversations.length === 0 ? (
          <div className="px-3 py-2 text-xs text-[#6B6B66]">
            {searchQuery ? 'No matching chats' : 'No recent chats yet'}
          </div>
        ) : (
          filteredConversations.map((conv) => {
            const isSelected = conv.id === activeId;
            return (
              <div
                key={conv.id}
                onClick={() => handleSelectConversation(conv.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectConversation(conv.id);
                  }
                }}
                className={`group flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs sm:text-[13px] transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-white/[0.09] text-[#F0DB73] font-medium'
                    : 'text-[#B5B5AF] hover:bg-white/[0.05] hover:text-[#F5F5F3]'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <MessageSquare className="w-3.5 h-3.5 shrink-0 opacity-60" />
                  <span className="truncate">{conv.title}</span>
                </div>
                <button
                  type="button"
                  onClick={(e) => handleDeleteConversation(e, conv.id)}
                  aria-label="Delete conversation"
                  className="opacity-0 group-hover:opacity-100 p-1 rounded-md text-[#8E8E88] hover:text-red-400 hover:bg-white/[0.06] transition-all shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })
        )}
      </div>

      {/* Bottom Profile + Back to Portfolio Pill (Matching Reference Footer) */}
      <div className="p-3 border-t border-white/[0.07] space-y-3">
        <div className="flex items-center gap-2.5 px-1.5">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-[#F0DB73]/40 shrink-0 bg-[#1C1D1B]">
            <img
              src={portraitImg}
              alt={personalBio.name}
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-[#F5F5F3] truncate">
              {personalBio.shortName}
            </div>
            <div className="text-[11px] text-[#C6DF6F] truncate">
              Founder · xyonify &amp; Shopcart
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onBackToPortfolio}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-[#181917] hover:border-[#F0DB73]/60 hover:text-[#F0DB73] text-xs font-semibold text-[#F5F5F3] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Portfolio</span>
        </button>
      </div>
    </div>
  );

  const composerElement = (
    <div className="w-full max-w-3xl mx-auto">
      <div className="relative rounded-[28px] bg-[#1D1E1C] border border-white/[0.11] focus-within:border-[#F0DB73]/55 shadow-[0_18px_48px_rgba(0,0,0,0.5)] transition-colors px-3.5 py-2.5 sm:px-4 sm:py-3">
        <div className="flex items-end gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={handleNewChat}
            title="Start new chat"
            aria-label="Start new chat"
            className="w-9 h-9 rounded-full text-[#9C9C97] hover:text-[#F0DB73] hover:bg-white/[0.06] flex items-center justify-center transition-colors shrink-0 cursor-pointer mb-0.5"
          >
            <SquarePen className="w-4 h-4" />
          </button>

          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask Xyon AI anything..."
            className="flex-1 bg-transparent text-sm sm:text-[15px] text-[#F5F5F3] placeholder:text-[#84847E] outline-none resize-none max-h-[168px] py-2 leading-relaxed"
          />

          <div className="flex items-center gap-1.5 shrink-0 mb-0.5">
            {/* Think Toggle (Matching ChatGPT Reference) */}
            <button
              type="button"
              onClick={() => setThinkMode((prev) => !prev)}
              aria-pressed={thinkMode}
              title={
                thinkMode
                  ? 'Deep thinking enabled'
                  : 'Enable deeper reasoning mode'
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                thinkMode
                  ? 'bg-[#F0DB73]/15 border-[#F0DB73]/50 text-[#F0DB73]'
                  : 'bg-transparent border-white/[0.08] text-[#9C9C97] hover:text-[#F5F5F3] hover:border-white/20'
              }`}
            >
              <Brain className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Think</span>
            </button>

            {/* Voice Dictation Button */}
            <button
              type="button"
              onClick={handleToggleVoice}
              aria-label={isListening ? 'Stop voice input' : 'Voice input'}
              title={isListening ? 'Listening… click to stop' : 'Voice dictation'}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                isListening
                  ? 'bg-red-500/20 text-red-400 animate-pulse'
                  : 'text-[#9C9C97] hover:text-[#F5F5F3] hover:bg-white/[0.06]'
              }`}
            >
              {isListening ? (
                <MicOff className="w-4 h-4" />
              ) : (
                <Mic className="w-4 h-4" />
              )}
            </button>

            {/* Send / Stop Primary Yellow-Lime Button */}
            {isStreaming ? (
              <button
                type="button"
                onClick={handleStopStreaming}
                aria-label="Stop generating"
                className="w-9 h-9 rounded-full bg-[#F0DB73] text-[#141513] hover:bg-[#C6DF6F] flex items-center justify-center transition-colors cursor-pointer shadow-[0_6px_18px_rgba(240,219,115,0.3)]"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => sendMessage(input)}
                disabled={!input.trim()}
                aria-label="Send message"
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                  input.trim()
                    ? 'bg-gradient-to-r from-[#F0DB73] via-[#C6DF6F] to-[#87D67C] text-[#141513] shadow-[0_6px_18px_rgba(198,223,111,0.35)] hover:scale-105'
                    : 'bg-white/[0.08] text-[#6B6B66] cursor-not-allowed'
                }`}
              >
                <ArrowUp className="w-4 h-4 stroke-[2.5]" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="h-[100dvh] w-full flex bg-[#151514] text-[#F5F5F3] overflow-hidden selection:bg-[#C6DF6F] selection:text-[#141513]">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:block h-full shrink-0 transition-all duration-300 overflow-hidden ${
          sidebarOpen ? 'w-[264px]' : 'w-0'
        }`}
      >
        <div className="w-[264px] h-full">{sidebarContent}</div>
      </aside>

      {/* Mobile Slide-over Sidebar */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileSidebarOpen(false)}
              className="fixed inset-0 z-40 bg-black/75 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 bottom-0 left-0 z-50 w-[272px] lg:hidden"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0 h-full relative">
        {/* Subtle Warm Gold-Lime Ambient Glow matching Portfolio Theme */}
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[540px] h-[240px] bg-gradient-to-b from-[#F0DB73]/[0.07] via-[#C6DF6F]/[0.04] to-transparent blur-[90px]" />

        {/* Top Header Bar */}
        <header className="relative z-10 flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/[0.06] bg-[#151514]/85 backdrop-blur-xl shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open menu"
              className="lg:hidden w-9 h-9 rounded-xl bg-[#1C1D1B] border border-white/[0.08] text-[#C6C6C1] hover:text-[#F0DB73] flex items-center justify-center transition-colors cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>

            {!sidebarOpen && (
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open sidebar"
                title="Open sidebar"
                className="hidden lg:flex w-9 h-9 rounded-xl bg-[#1C1D1B] border border-white/[0.08] text-[#C6C6C1] hover:text-[#F0DB73] items-center justify-center transition-colors cursor-pointer"
              >
                <PanelLeftOpen className="w-4 h-4" />
              </button>
            )}

            <div className="flex items-center gap-2 min-w-0">
              <span className="font-heading font-bold text-sm sm:text-base text-[#F5F5F3] truncate">
                {hasMessages ? activeConversation.title : 'Xyon AI'}
              </span>
              {thinkMode && (
                <span className="text-[11px] font-semibold text-[#F0DB73] shrink-0">
                  · Think
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleNewChat}
              title="New chat"
              aria-label="New chat"
              className="w-9 h-9 rounded-full border border-white/[0.09] bg-[#1C1D1B] text-[#C6C6C1] hover:text-[#F0DB73] hover:border-[#F0DB73]/40 flex items-center justify-center transition-colors cursor-pointer"
            >
              <SquarePen className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onBackToPortfolio}
              className="btn-outline-pill px-4 py-1.5 text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Portfolio</span>
            </button>
          </div>
        </header>

        {/* Main Content: Empty Home State vs Active Conversation */}
        {!hasMessages ? (
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 pb-14 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-2xl flex flex-col items-center text-center"
            >
              <h1 className="font-heading font-semibold text-2xl sm:text-4xl text-[#F5F5F3] tracking-tight mb-7">
                How can I help,{' '}
                <span className="bg-gradient-to-r from-[#F0DB73] via-[#C6DF6F] to-[#87D67C] bg-clip-text text-transparent">
                  today?
                </span>
              </h1>

              {/* Centered ChatGPT-Style Prompt Input */}
              {composerElement}

              {/* Clean Suggestion Rows (Matching Screenshot 2 Reference) */}
              <div className="w-full max-w-xl mt-6 space-y-1 text-left">
                {SUGGESTION_PROMPTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => sendMessage(item.prompt)}
                      className="w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm text-[#B8B8B2] hover:text-[#F5F5F3] hover:bg-white/[0.04] transition-colors cursor-pointer group"
                    >
                      <Icon className="w-4 h-4 text-[#C6DF6F] group-hover:text-[#F0DB73] shrink-0 transition-colors" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        ) : (
          <>
            {/* Scrollable Message Stream */}
            <div className="relative z-10 flex-1 overflow-y-auto px-4 sm:px-6 py-6 sm:py-8">
              <div className="max-w-3xl mx-auto space-y-6 sm:space-y-8 pb-4">
                {activeConversation.messages.map((msg, idx) => {
                  const isUser = msg.role === 'user';
                  const isLastMessage = idx === activeConversation.messages.length - 1;
                  const isWaitingForToken =
                    !isUser && isLastMessage && isStreaming && !msg.content;

                  if (isUser) {
                    return (
                      <div key={msg.id} className="flex justify-end">
                        <div className="max-w-[85%] sm:max-w-[75%] rounded-3xl px-5 py-3 bg-[#242522] border border-[#F0DB73]/25 text-sm sm:text-[15px] text-[#F5F5F3] leading-relaxed whitespace-pre-wrap break-words shadow-sm">
                          {msg.content}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div key={msg.id} className="flex items-start gap-3 sm:gap-4">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F0DB73] via-[#C6DF6F] to-[#87D67C] text-[#141513] font-brand font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5 shadow-[0_6px_18px_rgba(240,219,115,0.22)]">
                        X.
                      </div>

                      <div className="flex-1 min-w-0 space-y-2.5">
                        {isWaitingForToken ? (
                          <div className="flex items-center gap-1.5 py-2.5">
                            <span className="w-2 h-2 rounded-full bg-[#F0DB73] animate-bounce [animation-delay:-0.2s]" />
                            <span className="w-2 h-2 rounded-full bg-[#C6DF6F] animate-bounce [animation-delay:-0.1s]" />
                            <span className="w-2 h-2 rounded-full bg-[#87D67C] animate-bounce" />
                          </div>
                        ) : msg.error ? (
                          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200 space-y-2">
                            <p>{msg.content}</p>
                            <button
                              type="button"
                              onClick={() => handleRegenerate(msg.id)}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F0DB73] hover:underline cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Try again</span>
                            </button>
                          </div>
                        ) : (
                          <MarkdownContent content={msg.content} />
                        )}

                        {/* Message Action Bar (Matching Screenshot 1 Reference) */}
                        {!isWaitingForToken && !msg.error && !(isLastMessage && isStreaming) && (
                          <div className="flex items-center gap-1 pt-0.5 text-[#8E8E88]">
                            <button
                              type="button"
                              onClick={() => handleCopyMessage(msg.id, msg.content)}
                              aria-label="Copy response"
                              title="Copy"
                              className="p-1.5 rounded-lg hover:bg-white/[0.06] hover:text-[#F0DB73] transition-colors cursor-pointer"
                            >
                              {copiedId === msg.id ? (
                                <Check className="w-3.5 h-3.5 text-[#87D67C]" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => handleFeedback(msg.id, 'up')}
                              aria-label="Good response"
                              title="Good response"
                              className={`p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors cursor-pointer ${
                                msg.feedback === 'up'
                                  ? 'text-[#C6DF6F]'
                                  : 'hover:text-[#F5F5F3]'
                              }`}
                            >
                              <ThumbsUp className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleFeedback(msg.id, 'down')}
                              aria-label="Bad response"
                              title="Bad response"
                              className={`p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors cursor-pointer ${
                                msg.feedback === 'down'
                                  ? 'text-[#F0DB73]'
                                  : 'hover:text-[#F5F5F3]'
                              }`}
                            >
                              <ThumbsDown className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleSpeakMessage(msg.id, msg.content)}
                              aria-label={speakingId === msg.id ? 'Stop reading' : 'Read aloud'}
                              title={speakingId === msg.id ? 'Stop reading' : 'Read aloud'}
                              className={`p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors cursor-pointer ${
                                speakingId === msg.id
                                  ? 'text-[#F0DB73]'
                                  : 'hover:text-[#F5F5F3]'
                              }`}
                            >
                              {speakingId === msg.id ? (
                                <VolumeX className="w-3.5 h-3.5" />
                              ) : (
                                <Volume2 className="w-3.5 h-3.5" />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => handleRegenerate(msg.id)}
                              aria-label="Regenerate response"
                              title="Regenerate"
                              className="p-1.5 rounded-lg hover:bg-white/[0.06] hover:text-[#F0DB73] transition-colors cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Bottom Pinned Composer */}
            <div className="relative z-10 px-4 sm:px-6 pt-2 pb-4 sm:pb-5 bg-gradient-to-t from-[#151514] via-[#151514] to-transparent shrink-0">
              <p className="text-center text-[11px] text-[#7A7A74] mb-2">
                Xyon AI can make mistakes. Check important info.
              </p>
              {composerElement}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
