import validator from "validator"
import { getDBConnection } from "../db/db.js"
import bycrypt from "bcryptjs"
import { error } from "node:console"

export async function registerUser(req, res) {

    let { name, email, username, password } = req.body

    if(!name || !email || !username || !password) {
        return res.status(400).json({error: "All fields are required."})

    }

    name = name.trim()
    email = email.trim()
    username = username.trim()

    if(!/^[a-zA-Z0-9_-]{1,20}$/.test(username)) {
        return res.status(400).json({error: "Username must be 1–20 characters, using letters, numbers, _ or -."})

    }

    if(!validator.isEmail(email)) {
        return res.status(400).json({error: "Invalid Email Format"})
    }

    try {
        const db = await getDBConnection()

        const existing = await db.get("SELECT id FROM users WHERE email = ? OR username = ?", [email, username])

        if (existing) {
            return res.status(400).json({error: "Email or username is already existing"})
        }

        const hashed = await bycrypt.hash(password, 10)

        const result = await db.run("INSERT INTO users (name, level, email, username, password) VALUES (?, ?, ?, ?, ?)", [name, 10, email, username, hashed])

        res.status(201).json({message: "User registered"})
    }
    catch(err) {
        console.log("Registration", err.message)
        res.status(500).json({error: "Registration failed, please try again."})
    }
}

export async function loginUser(req, res){
    let {username, password} = req.body

    if(!username || !password) {
        return res.status(400).json({error: "All fields are required"})
    }

    username = username.trim()

    try{
        const db = await getDBConnection()

        const user = await db.get("SELECT * FROM users WHERE username = ?", [username])

        if(!user) {
            return res.status(401).json({error: "Invalid credentials"})
        }

        const isValid = await bycrypt.compare(password, user.password)

        if(!isValid) {
            return res.status(401).json({error: "Invalid credentials"})
        }

        req.session.userId = user.id
        req.session.level = user.level

        res.json({message: "Logged in"})
    }
    catch(err) {
        console.log("login error", err.message)
        res.status(500).json({error: "Login failed. Please try again."})
    }
}

export async function logoutUser(req, res){

    req.session.destroy(() => {
        res.json({message: "Logged Out"})
    })
}