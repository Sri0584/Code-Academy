import { Logger } from "@packages/logger";
import path from "path";
import { config } from "dotenv";
config();
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
import { DataSource } from "typeorm";
const isDevelopment = process.env.NODE_ENV === "development";

export const AppDataSource = new DataSource({
	type: "postgres",
	host: process.env.DB_HOST,
	port: parseInt(process.env.DB_PORT as string, 10),
	username: process.env.DB_USERNAME,
	password: process.env.DB_PASSWORD,
	database: process.env.DB_NAME,
	synchronize: !!isDevelopment,
	logging: false,
	entities: [path.join(__dirname, "..", "entity", "**", "*.{ts,js}")],
	migrations: [path.join(__dirname, "..", "migrations", "**", "*.{ts,js}")],
	subscribers: [],
});

export const initializedDatabase = () => {
	AppDataSource.initialize()
		.then(() => {
			Logger.success("Local Database has been initialized!");
		})
		.catch((error) =>
			Logger.error("Error during Database initialization", error),
		);
};
