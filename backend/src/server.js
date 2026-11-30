//Pro mongo funfa
import orderHistoryRoutes from "./routes/orderHistory.routes.js";
import orderFeedbackRoutes from "./routes/orderFeedback.routes.js";
import 'dotenv/config';
import { connectMongoDB } from './config/mongodb.js';

//evita conflito
import cors from 'cors';

import express from "express";
import productRoutes from "./routes/products.routes.js";
import categoryRoutes from "./routes/categories.routes.js"
import orderRoutes from "./routes/orders.routes.js";
import orderItemsRoutes from "./routes/orders-items.routes.js";
import clientRoutes from "./routes/clients.router.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";

const app = express();
const PORT = process.env.PORT || 8080;

const allowedOrigins = [
    "http://localhost:5173",
    "https://delivery-whatsapp-lovat.vercel.app"
];

app.use(cors({
    origin: allowedOrigins
}));

app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/products", productRoutes);
app.use("/categories", categoryRoutes);
app.use("/orders", orderRoutes);
app.use("/clients", clientRoutes);
app.use("/orders/:id_order/items", orderItemsRoutes);

//Rotas do mongo
app.use("/order-history", orderHistoryRoutes);
app.use("/order-feedback", orderFeedbackRoutes);

async function startServer() {
    await connectMongoDB();

    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

startServer();
