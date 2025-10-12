import dotenv from 'dotenv';
import passport from './middlewares/jwtStrategy.js';
import express from 'express';
import handlebars from 'express-handlebars';
import { Server } from 'socket.io';
import { createServer } from 'http';
import Handlebars from 'handlebars';

import productRouter from './routes/product.router.js';
import cartRouter from './routes/cart.router.js';
import userRouter from './routes/users.router.js';
import viewsRouter from './routes/views.router.js';
import sessionRouter from './routes/sessions.router.js';
import websocket from './websocket.js';

import { __dirname } from './utils/constantUtil.js';
import { errorHandler } from './middlewares/errorHandler.js';
import logger from './utils/logger.js';
import connectDB from './config/db.config.js';
import { swaggerUi, specs } from "./config/swagger.config.js";

// Configuración de variables de entorno
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

// Mostrar JWT_SECRET para debug
console.log("JWT_SECRET =", process.env.JWT_SECRET);

// Conectar a MongoDB
connectDB();

// Middleware para parsear JSON y URL encoded
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Inicializar Passport y configurar JWT
app.use(passport.initialize());


// Ruta de prueba
app.get('/', (req, res) => res.send('Servidor funcionando ✔️'));

// Ruta protegida de ejemplo
app.get(
  '/protected',
  passport.authenticate('jwt', { session: false }),
  (req, res) => {
    res.send(`Ruta protegida. Usuario: ${req.user?.email || 'desconocido'}`);
  }
);

// 🔹 Swagger
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(specs));

// 🔹 Configuración de Handlebars + Helpers
Handlebars.registerHelper("calculateTotal", function(products) {
  if (!products || products.length === 0) return 0;
  return products.reduce((total, item) => total + (item.product?.price * item.quantity || 0), 0).toFixed(2);
});
Handlebars.registerHelper("multiply", (a, b) => a * b);
Handlebars.registerHelper("eq", (a, b) => a === b);

app.engine('handlebars', handlebars.engine());
app.set('views', __dirname + '/../views');
app.set('view engine', 'handlebars');

// 🔹 Routers
app.use("/api/products", productRouter);
app.use("/api/carts", cartRouter);
app.use("/api/users", userRouter);
app.use("/api/sessions", sessionRouter);
app.use("/", viewsRouter);

// 🔹 Servidor y WebSocket
const httpServer = createServer(app);
const io = new Server(httpServer);
websocket(io);

httpServer.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

// 🔹 Middleware global de errores (al final de todo)
app.use(errorHandler);

