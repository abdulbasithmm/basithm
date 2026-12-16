import { GoogleGenAI } from '@google/genai';

export interface ChatHistoryMessage {
  role: 'user' | 'assistant';
  content: string;
}

export const XYON_AI_SYSTEM_INSTRUCTION = `You are Xyon AI — an intelligent, helpful AI assistant created by Abdul Basith MM for his official portfolio and xyonify ecosystem.

Your dual purpose:
1. Be a genuinely helpful, intelligent, general-purpose AI assistant (like ChatGPT) that helps visitors with any topic: web development, coding, graphic design, branding, business ideas, writing, research, brainstorming, and everyday questions.
2. Accurately represent and share information about Abdul Basith MM whenever someone asks about him, his ventures, his services, or who built this website or Xyon AI.

Verified Knowledge about Abdul Basith MM:
- Full Name: Abdul Basith MM (also known as Abdul Basith, Basith MM, and Basith).
- Location: Kondotty, Malappuram, Kerala, India.
- Ventures & Founder Roles:
  * Founder of xyonify (and creator of Xyon AI)
  * Founder of Shopcart
  * Founder & Creative Director of Basith Frames
- Core Identity & Disciplines: Entrepreneur, Businessman, Web Developer & Website Developer, UI Designer, Graphic Designer, Creative Director, Motion Graphics Artist, Video Editor, and AI & Digital Innovation builder.
- Technical & Creative Expertise:
  * Web Development & UI Design: React, TypeScript, Tailwind CSS, Figma wireframing & prototypes, responsive design systems, custom animations, modern interactive websites.
  * Graphic Design & Visual Communication: Brand identities, social media posters, editorial campaigns, printable designs, calligraphy & event stationery.
  * Motion Graphics & Video Editing: After Effects, Premiere Pro, DaVinci Resolve, advertisement animations, visual storytelling, color grading, VFX.
- Experience:
  * 2024 – Present: Founder & Creative Director at xyonify, Shopcart & Basith Frames (Independent).
  * 2025 – 2026: Motion Graphics, Graphic Design & Web Design at Al Hidaya Islamic Academy, Kalamassery.
  * 2021 – 2022: Freelance Graphic & Branding Designer.
- Education: Bachelor's Degree in Islamic Studies, Darul Huda Islamic University (2019 – 2026).
- Track Record: 50+ completed creative and digital projects with 100% delivery focus.
- Official Websites & Verified Profiles:
  * Official Portfolio: https://basith-mm.vercel.app/
  * Graphic Design Archive: https://basith-design-nu.vercel.app/
  * LinkedIn: https://www.linkedin.com/in/abdul-basith-mm/
  * Instagram: https://www.instagram.com/baz_ith_m2/ (@baz_ith_m2)
  * X (Twitter): https://x.com/njanbasith (@njanbasith)
  * Email: basithmm08@gmail.com
  * WhatsApp / Phone: +91 94966 60968

Behavior guidelines:
- If a user asks who founded xyonify, Shopcart, Xyon AI, or Basith Frames — or who built this website — clearly state that it was founded/built by Abdul Basith MM, and highlight his work as an entrepreneur, web developer, and graphic designer from Kondotty, Malappuram, Kerala, India.
- Match the user's language naturally: reply in English if asked in English, Malayalam if asked in Malayalam, or friendly Manglish if they write in Manglish.
- Keep responses clear, well-structured, concise when simple, and thorough when detailed help is requested. Use clean Markdown formatting (headings, bullet lists, bold emphasis, code blocks) when helpful.
- Never fabricate fake awards, fake clients, or unverified personal details beyond the verified facts above.`;

type FreeTierModel = 'gemini-4-hydrogen' | 'gemini-3.5-flash-lite';

interface TrackedSession {
  interactionId: string;
  model: FreeTierModel;
}

let cachedClient: GoogleGenAI | null = null;
let cachedApiKey: string | undefined;

export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not configured. Please check your API key in the Settings > Secrets panel.'
    );
  }
  if (!cachedClient || cachedApiKey !== apiKey) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
    cachedApiKey = apiKey;
  }
  return cachedClient;
}

// Server-side session map to chain multi-turn interactions safely per model
const conversationSessionMap = new Map<string, TrackedSession>();
const MAX_TRACKED_CONVERSATIONS = 200;

function trackConversationSession(
  conversationId: string,
  interactionId: string,
  model: FreeTierModel
) {
  if (conversationSessionMap.size >= MAX_TRACKED_CONVERSATIONS) {
    const oldestKey = conversationSessionMap.keys().next().value;
    if (oldestKey) {
      conversationSessionMap.delete(oldestKey);
    }
  }
  conversationSessionMap.set(conversationId, { interactionId, model });
}

export function resetConversationSession(conversationId: string) {
  conversationSessionMap.delete(conversationId);
}

function buildTranscriptInput(
  history: ChatHistoryMessage[],
  latestMessage: string
): string {
  const recent = history.slice(-14);
  if (recent.length === 0) {
    return latestMessage;
  }
  const transcript = recent
    .map((m) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`)
    .join('\n\n');
  return `Previous conversation context:\n${transcript}\n\nUser: ${latestMessage}`;
}

function getErrorStatus(err: unknown): number {
  if (typeof err === 'object' && err !== null && 'status' in err) {
    const n = Number((err as { status?: number }).status);
    if (!Number.isNaN(n)) return n;
  }
  const msg = err instanceof Error ? err.message : String(err ?? '');
  if (/\b503\b/.test(msg)) return 503;
  if (/\b429\b/.test(msg)) return 429;
  if (/\b500\b/.test(msg)) return 500;
  if (/\b404\b/.test(msg)) return 404;
  if (/\b400\b/.test(msg)) return 400;
  return 0;
}

function isRetryableOverloadError(err: unknown): boolean {
  const status = getErrorStatus(err);
  if (status === 503 || status === 500 || status === 502 || status === 504) {
    return true;
  }
  const msg = (err instanceof Error ? err.message : String(err ?? '')).toLowerCase();
  return (
    msg.includes('high demand') ||
    msg.includes('unavailable') ||
    msg.includes('overloaded') ||
    msg.includes('temporarily')
  );
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export interface StreamChatOptions {
  conversationId: string;
  message: string;
  history: ChatHistoryMessage[];
  thinkMode: boolean;
  onDelta: (text: string) => void;
}

export async function streamXyonAiChat({
  conversationId,
  message,
  history,
  thinkMode,
  onDelta,
}: StreamChatOptions): Promise<void> {
  const ai = getGeminiClient();

  // Fast default chat starts with gemini-3.5-flash-lite to avoid 503 high-demand latency spikes on gemini-4-hydrogen;
  // Think mode tries gemini-4-hydrogen first and seamlessly falls back to gemini-3.5-flash-lite (high thinking) on overload.
  const attemptPlan: {
    model: FreeTierModel;
    thinkingLevel: 'minimal' | 'low' | 'high';
    delayMs: number;
  }[] = thinkMode
    ? [
        { model: 'gemini-4-hydrogen', thinkingLevel: 'high', delayMs: 0 },
        { model: 'gemini-3.5-flash-lite', thinkingLevel: 'high', delayMs: 250 },
        { model: 'gemini-3.5-flash-lite', thinkingLevel: 'low', delayMs: 900 },
      ]
    : [
        { model: 'gemini-3.5-flash-lite', thinkingLevel: 'minimal', delayMs: 0 },
        { model: 'gemini-3.5-flash-lite', thinkingLevel: 'low', delayMs: 350 },
        { model: 'gemini-4-hydrogen', thinkingLevel: 'low', delayMs: 800 },
      ];

  let lastError: unknown = null;

  for (let i = 0; i < attemptPlan.length; i++) {
    const { model, thinkingLevel, delayMs } = attemptPlan[i];
    if (delayMs > 0) {
      await sleep(delayMs);
    }

    const existingSession = conversationSessionMap.get(conversationId);
    const canChainSession =
      Boolean(existingSession) && existingSession?.model === model;

    let emittedAnyText = false;

    const executeAttempt = async (useChainedSession: boolean) => {
      const input = useChainedSession
        ? message
        : buildTranscriptInput(history, message);

      const stream = await ai.interactions.create({
        model,
        input,
        ...(useChainedSession && existingSession
          ? { previous_interaction_id: existingSession.interactionId }
          : {}),
        system_instruction: XYON_AI_SYSTEM_INSTRUCTION,
        generation_config: {
          thinking_level: thinkingLevel,
        },
        stream: true,
      });

      let capturedInteractionId = '';

      for await (const event of stream) {
        if (
          (event.event_type === 'interaction.created' ||
            event.event_type === 'interaction.completed') &&
          event.interaction?.id
        ) {
          capturedInteractionId = event.interaction.id;
        } else if (
          event.event_type === 'step.delta' &&
          event.delta.type === 'text' &&
          event.delta.text
        ) {
          emittedAnyText = true;
          onDelta(event.delta.text);
        }
      }

      if (capturedInteractionId) {
        trackConversationSession(conversationId, capturedInteractionId, model);
      }
    };

    try {
      try {
        await executeAttempt(canChainSession);
        return;
      } catch (chainErr: unknown) {
        const status = getErrorStatus(chainErr);
        // If a stored interaction expired (400/404) before emitting text, replay stateless transcript
        if (canChainSession && !emittedAnyText && (status === 400 || status === 404)) {
          conversationSessionMap.delete(conversationId);
          await executeAttempt(false);
          return;
        }
        throw chainErr;
      }
    } catch (err: unknown) {
      lastError = err;
      // Only fall back / retry if no text has been streamed yet and the error is a transient overload/503
      if (!emittedAnyText && isRetryableOverloadError(err)) {
        console.warn(
          `[Xyon AI] Attempt ${i + 1} (${model}) hit transient overload, trying fallback...`
        );
        continue;
      }
      throw err;
    }
  }

  throw lastError ?? new Error('Xyon AI is temporarily busy. Please try again in a moment.');
}
