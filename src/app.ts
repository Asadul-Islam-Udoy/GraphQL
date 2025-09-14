import express from 'express';
import cors from 'cors';
import ProductRouter from './routers/ProductRouter.js';
import UserRouter from './routers/UserRouter.js';
import bodyParser from 'body-parser';
const app = express();

app.use(cors());
app.use(express.json());
app.use(bodyParser.json())
// REST routes
app.use('/api/users', UserRouter);
app.use('/api/products', ProductRouter);

export default app;
