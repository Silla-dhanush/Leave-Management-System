const express = require('express')
const dotenv = require('dotenv')
const connectDb = require("./config/db")
const authRoutes = require('./routes/authRoute')
const leaveRoutes = require('./routes/leaveRote')

const app = express()
dotenv.config()

app.use(express.json())

// connectDb()

app.use('/api/auth', authRoutes)

app.use('/api/leaves', leaveRoutes)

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

