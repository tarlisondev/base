import express from "express";
import cors from 'cors';
import env from "./config/env";
import routes from "./routes";

const app = express();

// Middleware para JSON
app.use(express.json());
app.use(cors({ origin: '*' })) // Alls

// Rotas
app.use("/api", routes);

app.listen(env.port, () => {
    console.log(`🚀 Servidor rodando na porta ${env.port}`);
});
