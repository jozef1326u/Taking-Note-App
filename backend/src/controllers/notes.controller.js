
import express from "express"
import { Note } from "../models/note.model.js"

export const getNotes = async (req, res) => {
    // res.send('notes')

    try {

        const allNote = await Note.find()

        // const url = "http://localhost:5000/notes"
        // const data = "hello"
        // const response = await fetch(url, {
        //     method: "POST", // Specify the method
        //     headers: {
        //         "Content-Type": "application/json", // Declare the content type
        //     },
        //     body: JSON.stringify(data), // Convert the JavaScript object to a JSON string
        // });
        console.log(allNote)

        res.status(200).json({ message: "success geting", notes: allNote })
    } catch (error) {
        console.log("error in the post method contorller")
        res.status(500).json({ message: "internal server error - getNotes controller" })
    }
}


// get a single note 
export const getSingleNote = async (req, res) => {
    console.log(req.params.id)

    try {

        const queryNote = await Note.findById(req.params.id)
        if (!queryNote) return res.status(404).json({ message: "no such id" })
        // res.send(`notes id: ${req.params.id}`)
        res.status(200).json({ message: "success", queryNote })
    } catch {
        res.status(500).json({ message: "error in getSingleNote Controller" })
    }
}


// creating a new note 
export const createNote = async (req, res) => {
    // console.log("note created")
    try {
        const { title, content } = req.body
        if (!title?.trim() || !content?.trim()) return res.status(400).json({ message: "tite and content are required" })
        const data = {
            title,
            content
        }
        console.log(data)
        const newNote = new Note(data)
        await newNote.save()
        res.status(201).json({ message: 'note created successfuly', newNote })
    } catch (error) {
        console.error(`error in the catch createNote controller`, error)
        res.status(500).json({ message: `errorr in createNote controller` })
    }
}


// deleting a single note 
export const deleteNote = async (req, res) => {

    try {

        const queryNote = await Note.findById(req.params.id)

        if (!queryNote) return res.status(404).json({ message: "cannot find this id - try another note id -- deleteNote controller" })

        console.log(req.params.id)
        //  const deleteNote =
        await Note.findByIdAndDelete(req.params.id)
        console.log(req.params.id)

        res.status(200).json({ message: 'note deleted successfully' })

    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'internal server error -- deleteNote controller' })

    }
}

// lets update the note 
export const updateNote = async (req, res) => {
    try {
        const { title, content } = req.body

        if (!title?.trim() || !content?.trim()) return res.status(400).json({ message: "all fields are required" })

        const queryNote = await Note.findById(req.params.id)
        if (!queryNote) return res.status(404).json({ message: "no such id for this note found - try another valid id" })

        const newdata = {
            title, content
        }


        const updatetedNote = await Note.findByIdAndUpdate(req.params.id, newdata, { new: true })

        res.status(200).json({
            message: "note updated successfuly",
            updatetedNote
        })

    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error -- updateNote controller", error })
    }
}
