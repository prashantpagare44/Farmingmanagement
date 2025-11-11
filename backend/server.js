import dotenv from 'dotenv'
import express from "express";
import Connectdb from './config/db.js';
// import  UserSchema from './models/User.js';
import AuthSchema  from './models/Auth.js';
import routes   from './routes/routes.js';
import dashboard from './routes/dashboardroute.js'
import marketRoutes from './routes/marketroutes.js' 
import  passport from  'passport';
import session from 'express-session'
import chatbot from './routes/chatbotroutes.js'
import Analytics from './routes/analytics.js'
// import dataImporterJob from './dataImporter.js'; 


import cors from 'cors';
import './middlewares/Passport.js';
const app = express();
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
dotenv.config();


const PORT=3000;
Connectdb();

app.use(cors());

app.use(session({
  secret: process.env.SESSION_SECRET || 'mysecret', 
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    maxAge: 1000 * 60 * 60 * 24 
  }
}));



app.use(passport.initialize());
app.use(passport.session());
app.use('/api/auth/',routes);
app.use('/api/dashboard/',dashboard)
app.use('/api/market/', marketRoutes)
app.use('/api/ai/',chatbot)
app.use('/api/analytics/',Analytics)
app.use('/api/',marketRoutes)



app.listen( PORT , ()=>{
    console.log(`server is working ${PORT}`);
})