/* eslint-disable no-console */

import express, { Request, Response } from 'express';
import next from 'next';
import { log, server as serverLog, error } from 'log-type';
import * as dotenv from 'dotenv';
import bodyParser from 'body-parser';

import { initBot } from './discord';
import { initEmail } from './email';

dotenv.config();

const env = process.env.NODE_ENV || 'production';
const isDevelopment = process.env.NODE_ENV === 'development';
const port = process.env.PORT || 8000;

const app = next({ dev: isDevelopment });
const handler = app.getRequestHandler();

function databaseLog(message: string) {
  log('[DATABASE]', 'green', message);
}
function botLog(message: string) {
  log('[BOT]', 'red', message);
}

(async () => {
  try {
    serverLog('Starting the server...');
    await app.prepare();
    const server = express();

    // Middleware
    server.use(bodyParser.urlencoded({ extended: false }));
    server.use(bodyParser.json());

    // Web server.
    server.all('*', (req: Request, res: Response) => {
      return handler(req, res);
    });
    server.listen(port, (err?: any) => {
      if (err) {
        throw err;
      }
      serverLog(`Ready on http://localhost:${port}`);
      serverLog(`NODE_ENV: ${env}`);
      serverLog('Server startup complete.');
    });

    // Setup bot.
    if (process.env.DEV_DISCORD_TOKEN) {
      botLog('Starting the bot...');
      await initBot();
      botLog('Bot started.');
    } else {
      botLog('No Discord token provided, skipping bot setup.');
    }

    // SendGrid
    initEmail();
  } catch (e) {
    error(e as any);
    process.exit(1);
  }
})();

export {};
