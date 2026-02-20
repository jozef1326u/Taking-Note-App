import mongoose from 'mongoose'

import dotenv from 'dotenv'
dotenv.config()

export async function connDB() {
    try {
        console.log(process.env.MONGODB_URI)
        const conn = await mongoose.connect(process.env.MONGODB_URI)
        if (conn) {
            console.log(`mongoose connected succesfullu`)
        }

    } catch (error) {
        console.log(`error on mongoose connection`)
    }
}


 