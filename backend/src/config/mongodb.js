import mongoose from 'mongoose';

export async function connectMongoDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log('MongoDB conectado com sucesso!');
    } catch (error) {
        console.error('Erro ao conectar MongoDB:', error.message);
        process.exit(1);
    }
}