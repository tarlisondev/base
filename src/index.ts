import express from "express";
import cors from 'cors';
import env from "./config/env";
import routes from "./routes";

const app = express();

// Middleware para JSON
app.use(express.json());
app.use(express.urlencoded({ extended: false }))
app.use(cors({ origin: ['https://tarlisondev.github.io', 'http://127.0.0.1:5500'] })) // Alls

// Rotas
app.use(routes);

app.listen(env.port, () => {
    console.log(`🚀 Servidor rodando na porta ${env.port}`);
});
