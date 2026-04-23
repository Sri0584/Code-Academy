import { Logger } from "@packages/logger";
import express from "express";
import { initializedDatabase } from "./config/dataSource.js";
import redis, { CACHE_TIMES, generateCacheKey } from "./config/redisClient.js";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import { corsConfig } from "./cors.js";

class Server {
	public app: express.Application;

	constructor() {
		this.app = express();
		this.config();
		this.routes();
	}

	public config(): void {
		if (!process.env.SERVER_PORT) {
			throw new Error("Env variable `SERVER_PORT` not available");
		}

		this.app.set("port", process.env.SERVER_PORT);
		initializedDatabase();
		this.app.use(corsConfig()); //cors configuration with emphasis on cookie support
		// Middleware for logging HTTP requests
		this.app.use(morgan("tiny"));
		// Add cookie parser middleware
		this.app.use(cookieParser());
	}

	public routes(): void {
		this.app.get("/", async (req, res) => {
			const key = generateCacheKey("test");
			let value = await redis.get(key);
			if (!value) {
				Logger.info(`Setting ${key} in Redis`);
				await redis.set(key, "testValue", "EX", CACHE_TIMES.oneMinute);
			} else {
				Logger.info(`Getting ${key} from Redis`);
			}
			res.send(`"Hello World!",${key}`);
		});
	}

	public start(): void {
		this.app.listen(this.app.get("port"), () =>
			Logger.info(`API is running at http://localhost:${this.app.get("port")}`),
		);
	}
}

export const server = new Server();
server.start();
