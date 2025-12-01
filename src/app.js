import express from 'express';
import dotenv from 'dotenv';
import passport from './middlewares/jwtStrategy.js';
import handlebars from 'express-handlebars';
import Handlebars from 'handlebars';

import mocksRouter from './routes/mocks.router.js';
import productRouter from './routes/product.router.js';
import cartRouter from './routes/cart.router.js';
import userRouter from './routes/users.router.js';
import viewsRouter from './routes/views.router.js';
import sessionRouter from './routes/sessions.router.js';
import adoptionRouter from "./routes/adoption.router.js";

import { __dirname } from './utils/constantUtil.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { swaggerUi, specs } from "./config/swagger.config.js";

import { logger } from "./config/logger.js";

dotenv.config();

const app = express();

// ========================================================
// 🟦 HTTP LOGGER (Winston)
// ========================================================
app.use((req, res, next) => {
  logger.http(`${req.method} ${req.url}`);
  next();
});

// ========================================================
// 🟦 Middlewares básicos
// ========================================================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Passport
app.use(passport.initialize());

// ========================================================
// 🟦 Endpoint base
// ========================================================
app.get('/', (req, res) => {
  logger.info("Endpoint raíz accedido");
  res.send('Servidor funcionando ✔️');
});

// Ruta protegida
app.get(
  '/protected',
  passport.authenticate('jwt', { session: false }),
  (req, res) => {
    logger.info(`Usuario accedió a /protected: ${req.user?.email}`);
    res.send(`Ruta protegida. Usuario: ${req.user?.email || 'desconocido'}`);
  }
);

// ========================================================
// 🟦 Swagger
// ========================================================
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(specs));

// ========================================================
// 🟦 Handlebars
// ========================================================
Handlebars.registerHelper("calculateTotal", function (products) {
  if (!products || products.length === 0) return 0;
  return products
    .reduce((total, item) => total + (item.product?.price * item.quantity || 0), 0)
    .toFixed(2);
});
Handlebars.registerHelper("multiply", (a, b) => a * b);
Handlebars.registerHelper("eq", (a, b) => a === b);

app.engine('handlebars', handlebars.engine());
app.set('views', __dirname + '/../views');
app.set('view engine', 'handlebars');


// ========================================================
// 🟦 Routers
// ========================================================
app.use("/api/mocks", mocksRouter);
app.use("/api/products", productRouter);
app.use("/api/carts", cartRouter);
app.use("/api/users", userRouter);      // <<<<<< PARA DOCUMENTAR
app.use("/api/sessions", sessionRouter);
app.use("/", viewsRouter);
app.use("/api/adoptions", adoptionRouter);

// ========================================================
// 🟦 Error handler
// ========================================================
app.use(errorHandler);

export default app;
