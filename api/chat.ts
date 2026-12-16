import { GoogleGenAI } from '@google/genai';

export const maxDuration = 60;

interface ChatHistoryMessage {
  role: 'user' | 'assistant';
  content: string;
}

type FreeTierModel = 'gemini-3.5-flash-lite' | 'gemini-4-hydrogen';

const XYON_AI_SYSTEM_INSTRUCTION = `You are Xyon AI — an intelligent, helpful AI assistant created by Abdul Basith MM for his official portfolio and xyonify ecosystem.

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

function isRetryableError(err: unknown): boolean {
  const status =
    typeof err === 'object' && err !== null && 'status' in err
      ? Number((err as { status?: number }).status)
      : 0;
  if (status === 503 || status === 500 || status === 502 || status === 504 || status === 404) {
    return true;
  }
  const msg = (err instanceof Error ? err.message : String(err ?? '')).toLowerCase();
  return (
    msg.includes('high demand') ||
    msg.includes('unavailable') ||
    msg.includes('overloaded') ||
    msg.includes('503') ||
    msg.includes('temporarily')
  );
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function formatFriendlyError(error: unknown): string {
  const rawMsg =
    error instanceof Error ? error.message : 'Unable to reach Xyon AI right now.';

  if (
    rawMsg.includes('API_KEY_INVALID') ||
    rawMsg.includes('PERMISSION_DENIED') ||
    rawMsg.includes('GEMINI_API_KEY')
  ) {
    return 'GEMINI_API_KEY is missing or invalid. Please verify GEMINI_API_KEY in your Vercel Project Environment Variables (or Settings > Secrets) and redeploy.';
  }
  if (rawMsg.includes('RESOURCE_EXHAUSTED') || rawMsg.includes('429')) {
    return 'Rate limit reached right now. Please wait a moment and try again.';
  }
  if (rawMsg.includes('503') || rawMsg.toLowerCase().includes('high demand')) {
    return 'AI servers are experiencing temporary high traffic right now. Please click Try again in a few seconds.';
  }
  return rawMsg;
}

export async function OPTIONS(): Promise<Response> {
  return new Response(null, { status: 204 });
}

export async function POST(request: Request): Promise<Response> {
  let body: Record<string, unknown> = {};
  try {
    const parsed = await request.json();
    if (parsed && typeof parsed === 'object') {
      body = parsed as Record<string, unknown>;
    }
  } catch {
    return Response.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';
  const thinkMode = Boolean(body.thinkMode);

  if (!rawMessage) {
    return Response.json({ error: 'Please enter a message.' }, { status: 400 });
  }

  if (rawMessage.length > 8000) {
    return Response.json(
      { error: 'Message is too long (max 8,000 characters).' },
      { status: 400 }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return Response.json(
      {
        error:
          'GEMINI_API_KEY is not configured on the server. Add GEMINI_API_KEY in Vercel Settings → Environment Variables and redeploy.',
      },
      { status: 500 }
    );
  }

  const rawHistory = Array.isArray(body.history) ? body.history : [];
  const history: ChatHistoryMessage[] = rawHistory
    .filter(
      (item: unknown): item is ChatHistoryMessage =>
        typeof item === 'object' &&
        item !== null &&
        'role' in item &&
        ((item as ChatHistoryMessage).role === 'user' ||
          (item as ChatHistoryMessage).role === 'assistant') &&
        'content' in item &&
        typeof (item as ChatHistoryMessage).content === 'string'
    )
    .map((item) => ({
      role: item.role,
      content: item.content.slice(0, 6000),
    }))
    .slice(-20);

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  const input = buildTranscriptInput(history, rawMessage);

  const attemptPlan: {
    model: FreeTierModel;
    thinkingLevel: 'minimal' | 'low' | 'high';
    delayMs: number;
  }[] = thinkMode
    ? [
        { model: 'gemini-4-hydrogen', thinkingLevel: 'high', delayMs: 0 },
        { model: 'gemini-3.5-flash-lite', thinkingLevel: 'high', delayMs: 250 },
        { model: 'gemini-3.5-flash-lite', thinkingLevel: 'low', delayMs: 800 },
      ]
    : [
        { model: 'gemini-3.5-flash-lite', thinkingLevel: 'minimal', delayMs: 0 },
        { model: 'gemini-3.5-flash-lite', thinkingLevel: 'low', delayMs: 350 },
        { model: 'gemini-4-hydrogen', thinkingLevel: 'low', delayMs: 700 },
      ];

  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const sendEvent = (payload: Record<string, unknown>) => {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}\n\n`));
      };

      let lastError: unknown = null;

      for (let i = 0; i < attemptPlan.length; i++) {
        const { model, thinkingLevel, delayMs } = attemptPlan[i];
        if (delayMs > 0) {
          await sleep(delayMs);
        }

        let emittedAnyText = false;

        try {
          const responseStream = await ai.interactions.create({
            model,
            input,
            system_instruction: XYON_AI_SYSTEM_INSTRUCTION,
            generation_config: {
              thinking_level: thinkingLevel,
            },
            stream: true,
            store: false,
          });

          for await (const event of responseStream) {
            if (
              event.event_type === 'step.delta' &&
              event.delta.type === 'text' &&
              event.delta.text
            ) {
              emittedAnyText = true;
              sendEvent({ type: 'delta', text: event.delta.text });
            }
          }

          sendEvent({ type: 'done' });
          controller.close();
          return;
        } catch (err: unknown) {
          lastError = err;
          if (!emittedAnyText && isRetryableError(err)) {
            continue;
          }
          break;
        }
      }

      sendEvent({ type: 'error', message: formatFriendlyError(lastError) });
      controller.close();
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    },
  });
}
