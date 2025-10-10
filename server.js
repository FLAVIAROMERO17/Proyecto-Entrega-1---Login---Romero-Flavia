const express = require('express');
const { Server } = require('socket.io');
const exphbs = require('express-handlebars');
const path = require('path');
const dotenv = require('dotenv');
dotenv.config();
const { initPassport, passport } = require('./src/config/passport');

// Mongo connection
require('./src/config/mongo');

initPassport();

const app = express();

// Handlebars
app.engine('handlebars', exphbs.engine());
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'src/views'));

// Static & parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'src/public')));

// Middleware global para inyectar io en req
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Routers
const viewsRouter = require('./src/routes/views.router');
const productsRouter = require('./src/routes/products.router');
const cartsRouter = require('./src/routes/carts.router');
const sessionsRouter = require('./src/routes/sessions.router');
const passwordRouter = require('./src/routes/password.router');

app.use('/', viewsRouter);
app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);
app.use('/api/sessions', sessionsRouter);
app.use('/api/password', passwordRouter);

// Start HTTP server
const PORT = process.env.PORT || 8080;

const httpServer = app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

// Socket.io
const io = new Server(httpServer);

io.on('connection', socket => {
  console.log('🟢 Cliente conectado');
  socket.on('disconnect', () => console.log('🔴 Cliente desconectado'));
});

app.use(passport.initialize());



// Export io for routers to emit events
module.exports = { io };
