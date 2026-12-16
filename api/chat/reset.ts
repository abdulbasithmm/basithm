import type { IncomingMessage, ServerResponse } from 'http';
import { resetConversationSession } from '../../server/gemini';

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

export default async function handler(req: VercelRequest, res: ServerResponse) {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  let conversationId = '';
  if (req.body && typeof req.body === 'object' && 'conversationId' in req.body) {
    const val = (req.body as { conversationId?: unknown }).conversationId;
    if (typeof val === 'string') conversationId = val.trim();
  }

  if (conversationId) {
    resetConversationSession(conversationId);
  }

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify({ ok: true }));
}
