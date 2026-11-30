import express from "express";
import cors from "cors";
import chatRoutes from './routes/chat.route.ts';
import customerRoutes from './routes/customer.route.ts';
import orderRoutes from './routes/order.route.ts';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use('/api', chatRoutes);

// Sample route
app.get("/", (req, res) => {
  res.send("Hello Bachir, Agentic App Backend is running!");
});

// Routes
app.use('/api', chatRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/orders', orderRoutes);

// Start server
const PORT:number = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});

