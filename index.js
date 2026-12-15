const express = require('express')
const dotenv = require('dotenv')
const connectDb = require("./config/db")
const authRoutes = require('./routes/authRoute')
const leaveRoutes = require('./routes/leaveRote')
const cookieParser = require('cookie-parser')
const auditLogRoute = require('./routes/auditLogRoute');
const cors = require("cors");

const app = express()
dotenv.config()

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json())

app.use(cookieParser())

app.use('/api/auth', authRoutes)

app.use('/api/leaves', leaveRoutes)

app.use('/api/auditlogs', auditLogRoute);

app.get('/health', (req, res) => {
    console.log("server should be start")
})

const PORT  = process.env.PORT || 3000

const startServer = async () => {
    try {
        await connectDb();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
};

startServer();

