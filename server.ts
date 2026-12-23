import 'dotenv/config';
import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer, type Plugin } from 'vite';
import {
  streamXyonAiChat,
  resetConversationSession,
  type ChatHistoryMessage,
} from './server/gemini.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '1mb' }));

  // Health endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Reset a server-side tracked chat session
  app.post('/api/chat/reset', (req, res) => {
    const conversationId =
      typeof req.body?.conversationId === 'string'
        ? req.body.conversationId.trim()
        : '';
    if (conversationId) {
      resetConversationSession(conversationId);
    }
    res.json({ ok: true });
  });

  // Streaming Gemini AI Chat endpoint (SSE)
  app.post('/api/chat', async (req, res) => {
    const rawMessage =
      typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const conversationId =
      typeof req.body?.conversationId === 'string' &&
      req.body.conversationId.trim().length > 0
        ? req.body.conversationId.trim().slice(0, 80)
        : 'default';
    const thinkMode = Boolean(req.body?.thinkMode);

    if (!rawMessage) {
      res.status(400).json({ error: 'Please enter a message.' });
      return;
    }

    if (rawMessage.length > 8000) {
      res.status(400).json({ error: 'Message is too long (max 8,000 characters).' });
      return;
    }

    const rawHistory = Array.isArray(req.body?.history) ? req.body.history : [];
    const history: ChatHistoryMessage[] = rawHistory
      .filter(
        (item: unknown): item is ChatHistoryMessage =>
          typeof item === 'object' &&
          item !== null &&
          ('role' in item &&
            ((item as ChatHistoryMessage).role === 'user' ||
              (item as ChatHistoryMessage).role === 'assistant')) &&
          'content' in item &&
          typeof (item as ChatHistoryMessage).content === 'string'
      )
      .map((item: ChatHistoryMessage) => ({
        role: item.role,
        content: item.content.slice(0, 6000),
      }))
      .slice(-20);

    // Prepare SSE stream
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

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
          'Gemini API key is missing or invalid. Please check your key in the Settings > Secrets panel.';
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
  });

  const httpServer = http.createServer(app);

  if (!isProd) {
    const hmrDisabled = process.env.DISABLE_HMR === 'true';

    // Vite 6 in middlewareMode still injects /@vite/client which tries to open a
    // WebSocket on port 24678 even when hmr: false. When HMR is disabled, skip
    // calling transport.connect so no failing WebSocket or unhandled rejection occurs.
    const disableHmrClientPlugin: Plugin = {
      name: 'disable-vite-hmr-client-connect',
      enforce: 'post',
      transform(code, id) {
        if (id.includes('/vite/dist/client/client.mjs')) {
          return code.replace(
            'transport.connect(createHMRHandler(handleMessage));',
            '/* HMR WebSocket disabled */'
          );
        }
        return null;
      },
    };

    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: hmrDisabled ? false : { server: httpServer },
        ...(hmrDisabled ? { ws: false } : {}),
      },
      ...(hmrDisabled ? { plugins: [disableHmrClientPlugin] } : {}),
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
