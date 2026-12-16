import type { IncomingMessage, ServerResponse } from 'http';
import {
  streamXyonAiChat,
  type ChatHistoryMessage,
} from '../server/gemini';

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelResponse extends ServerResponse {
  status?: (code: number) => VercelResponse;
  json?: (body: unknown) => void;
}

async function readJsonBody(req: VercelRequest): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body) as Record<string, unknown>;
    } catch {
      return {};
    }
  }
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};
  try {
    return JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return {};
  }
}

function sendJson(res: VercelResponse, statusCode: number, payload: Record<string, unknown>) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  const body = await readJsonBody(req);
  const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';
  const conversationId =
    typeof body.conversationId === 'string' && body.conversationId.trim().length > 0
      ? body.conversationId.trim().slice(0, 80)
      : 'default';
  const thinkMode = Boolean(body.thinkMode);

  if (!rawMessage) {
    sendJson(res, 400, { error: 'Please enter a message.' });
    return;
  }

  if (rawMessage.length > 8000) {
    sendJson(res, 400, { error: 'Message is too long (max 8,000 characters).' });
    return;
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

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');

  const sendEvent = (payload: Record<string, unknown>) => {
    if (!res.writableEnded) {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    }
  };

  try {
    await streamXyonAiChat({
      conversationId,
      message: rawMessage,
      history,
      thinkMode,
      onDelta: (text) => {
        sendEvent({ type: 'delta', text });
      },
    });

    sendEvent({ type: 'done' });
    res.end();
  } catch (error: unknown) {
    console.error('[api/chat] Gemini streaming error:', error);
    const rawMsg =
      error instanceof Error ? error.message : 'Unable to reach Xyon AI right now.';
    let friendlyMessage = rawMsg;

    if (
      rawMsg.includes('API_KEY_INVALID') ||
      rawMsg.includes('PERMISSION_DENIED') ||
      rawMsg.includes('GEMINI_API_KEY')
    ) {
      friendlyMessage =
        'GEMINI_API_KEY is missing or invalid. Add GEMINI_API_KEY in Settings > Secrets (or in Vercel Project Environment Variables if deployed on Vercel).';
    } else if (rawMsg.includes('RESOURCE_EXHAUSTED') || rawMsg.includes('429')) {
      friendlyMessage =
        'Rate limit reached right now. Please wait a moment and try again.';
    } else if (rawMsg.includes('503') || rawMsg.toLowerCase().includes('high demand')) {
      friendlyMessage =
        'AI servers are experiencing temporary high traffic right now. Please click Try again in a few seconds.';
    }

    sendEvent({ type: 'error', message: friendlyMessage });
    res.end();
  }
}
