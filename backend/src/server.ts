import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';

dotenv.config();

const app=express();
const PORT=process.env.PORT||5178;
const chatLimiter=rateLimit({
    windowMs:60*60*1000,
    max:100,
    message:{error:'Слишком много запросов. Подождите минуту.'},
})

app.use(cors());
app.use(express.json());

import requestLogin from './routes/login.route'
import requestsApi from './routes/api.routes'
app.use('/login',requestLogin)
app.use('/requests',requestsApi)

app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
});

export default app