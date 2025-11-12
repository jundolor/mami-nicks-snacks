import express from "express"
import { productsRouter } from "./routes/products.js"
import { authRouter } from "./routes/auth.js"
import { meRouter } from "./routes/me.js"
import dotenv from "dotenv"
import session from "express-session"
import { cartRouter } from "./routes/cart.js"

dotenv.config()

const app = express()
//const PORT = 8000
const PORT = process.env.PORT || 8000; // use Render's PORT first
const secret = process.env.MAMI_NICKZ_SESSION_SECRET

app.use(express.json())

app.use(session({
  secret: secret,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false,
    sameSite: 'lax'
  }
}))

app.use(express.static("public"))

app.use("/api/products", productsRouter)
app.use("/api/auth/me", meRouter)
app.use("/api/auth", authRouter)
app.use("/api/cart", cartRouter)
/*
app.listen(PORT, () => {
    console.log(`Server is running at ${PORT}`)
}).on("error", (err) => {
    console.error(`Server encountered error on ${err}`)
})
*/
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
}).on("error", (err) => {
    console.error(`Server encountered error on ${err}`)
})