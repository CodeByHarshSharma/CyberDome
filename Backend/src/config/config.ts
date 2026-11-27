import { config } from 'dotenv';
config();

type CONFIG = {
    readonly GOOGLE_API_KEY: string;
    readonly OLLAMA_API_KEY: string;
    readonly COHERE_API_KEY: string;
    readonly GROQ_API_KEY: string;

    readonly MONGO_URI: string;
    readonly JWT_SECRET: string;
    readonly GOOGLE_CLIENT_ID: string;
    readonly GOOGLE_CLIENT_SECRET: string;
    readonly GOOGLE_CALLBACK_URL: string;
    readonly IS_PROD: boolean;
}

const app_config: CONFIG = {
    GOOGLE_API_KEY: process.env.GOOGLE_API_KEY || "",
    OLLAMA_API_KEY: process.env.OLLAMA_API_KEY || "",
    COHERE_API_KEY: process.env.COHERE_API_KEY || "",
    GROQ_API_KEY: process.env.GROQ_API_KEY || "",

    MONGO_URI: process.env.MONGO_URI || "",
    JWT_SECRET: process.env.JWT_SECRET || "",
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID || "",
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET || "",
    GOOGLE_CALLBACK_URL: process.env.GOOGLE_CALLBACK_URL || "",
    IS_PROD: process.env.NODE_ENV === "production"
}

export default app_config