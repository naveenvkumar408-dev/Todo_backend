import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectdb from './config/mongodb.js';
import router from './routes/taskRoutes.js';

const app = express();
const port = process.env.PORT || 5000;  

connectdb()

app.use(express.json())
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://react-todo-gray-pi.vercel.app'
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}))


app.use("/api/tasks", router);

app.get('/',(req,res)=>{
     res.send('hello api')
})

app.listen(port, ()=> console.log("server started",port))