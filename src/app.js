import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
const app = express()

// it controls which origins (domains) are allowed to make requests to your backend, and whether credentials (cookies, auth headers) can be sent.
app.use(
    cors({
        origin: process.env.CORS_ORIGIN,
        credentials: true
    })
)

    // Parses incoming JSON request bodies from the frontend. The server will reject JSON larger than 16kb. It’s not about the backend sending data, it’s about receiving JSON data from requests.
    app.use(express.json({limit:"16kb"}))
    // Parses URL-encoded form data (like HTML form submissions). The request body must be ≤ 16kb. It’s not about the URL length itself — the data sent via POST or PUT is what’s limited.
    app.use(express.urlencoded({extended:true, limit:"16kb"}))
    // Serve static files from the "public" folder
    app.use(express.static("public"))

    app.use(cookieParser())


    //import routes
    import healthcheckRouter from "./routes/healthcheck.routes.js"
    import userRouter from "./routes/user.routes.js"
    import { errorHandler } from "./middlewares/error.middlewares.js"
    // routes
    app.use("/api/v1/healthcheck", healthcheckRouter)
    app.use("/api/v1/users", userRouter)

    app.use(errorHandler)
export { app } 