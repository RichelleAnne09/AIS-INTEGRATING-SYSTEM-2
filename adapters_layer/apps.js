import express from "express";
import 'dotenv/config.js';
import AuthRoutes from "./routes/AuthRoute.js";

const app = express();

app.use(express.json());

app.use((req, res, next) => {
    console.log(req.path, req.method);
    next();
});

app.use('/api/auth', AuthRoutes); // ✅ fixed: /Auth → /api/auth

const port = process.env.PORT || 5000;

app.listen(port, () => {
    console.log(`Listening to port ${port}...`);
});