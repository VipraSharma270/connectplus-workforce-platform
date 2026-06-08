/**
 * ConnectPlus API — Express server entry point.
 *
 * Middleware stack: Helmet → CORS → cookies → JSON body parser.
 * All routes mount under config.apiPrefix (default /api).
 * See src/routes/index.js for the full route registry.
 */
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { config } from './config/index.js';
import routes from './routes/index.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const app = express();

// Security headers (XSS, clickjacking, etc.)
app.use(helmet());
// Allow frontend origins with credentials (httpOnly JWT cookies)
app.use(cors({ origin: config.corsOrigins, credentials: true }));
app.use(cookieParser());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

const prefix = config.apiPrefix || '/api';
app.use(prefix, routes);

app.use(notFoundHandler);
app.use(errorHandler);

const server = app.listen(config.port, () => {
  console.log(`ConnectPlus API listening on port ${config.port} at ${prefix}`);
});

export default server;
