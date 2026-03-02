import express from 'express'
import cors from 'cors'
import path from "path"
// security Middleware >> 
import helmet from 'helmet'
import hpp from "hpp";
import mongoSanitize from "express-mongo-sanitize";
import xss from 'xss-clean';
import rateLimit from 'express-rate-limit'

//----------------------------------------
import { fileURLToPath } from 'url'

const app =  express()
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "10kb" }));
app.use(mongoSanitize());
app.use(xss());
app.use(hpp());
app.disable("x-powered-by");

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Rate limit
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: "Too many requests from this IP"
});
app.use("/api", limiter);

// Route that returns JSON for CORS testing
app.get('/api', (req, res) => {
    res.json({ message: "CORS is working!" });
});

// Serve the HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'test.html'));
});

app.listen(3000, () => {
    console.log("Server Runnig http://localhost:3000")
})