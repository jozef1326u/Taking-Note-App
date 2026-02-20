

import express from 'express'
import dotenv from 'dotenv'
import { connDB } from './config/db.js'
dotenv.config()
import bodyParser from 'body-parser'
import cors from 'cors'
import path from "path"

const app = express()
const PORT = process.env.PORT

import notesRouter from './routes/notes.route.js'



app.use(cors(
    {
        // origin: "*"
        origin: "http://localhost:5173",
        optionsSuccessStatus: 200 // some legacy browsers (IE11, various SmartTVs) choke on 204
    }
))


// app.use(bodyParser)
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use('/api/notes', notesRouter)



const __dirname = path.resolve()


if (process.env.NODE_ENV !== "development") {

    app.use(express.static(path.join(__dirname, "/frontend/dist")));
    app.get("*", (req, res) => {
        res.sendFile(path.resolve(__dirname, "../../frontend", "dist", "index.html"))
    })
}



// console.log(process.env.MONGODB_URI)
// console.log(PORT)
// console.log(process.env.POP)
connDB()

app.listen(PORT, () => {
    console.log(`Server listening on PORT: ${PORT}`)
})