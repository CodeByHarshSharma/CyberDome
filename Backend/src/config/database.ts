import mongoose from 'mongoose';
import config from './config.js';

let connecting: Promise<typeof mongoose> | null = null;

const connectToDb = async (): Promise<void> => {
    if (mongoose.connection.readyState === 1) return;

    if (!connecting) {
        connecting = mongoose
            .connect(config.MONGO_URI)
            .then((m) => {
                console.log('Database is connected');
                return m;
            })
            .catch((error) => {
                connecting = null;
                throw error;
            });
    }

    await connecting;
};

export default connectToDb;