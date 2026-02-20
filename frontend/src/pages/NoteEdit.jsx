import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useParams } from 'react-router-dom'
import { axiosInstance } from '../lib/axios'
import { IoReturnUpBack } from 'react-icons/io5'



const NoteEdit = () => {


    const [note, setNote] = useState([])

    const [textInput, setTextInput] = useState('')
    const [textareaText, setTextareaText] = useState('')

    const { id } = useParams()


    const setFields = async () => {
        console.log(textInput, textareaText)

    }


    const findNoteAndUpdate = async () => {
        try {

            const data = {

                title: textInput,
                content: textareaText,
            }

            console.log(data)

            // here i forgout to add the data.xxx to verifiy
            if (!data.title?.trim() || !data.content?.trim()) {
                toast.error('all fields required')
                console.log('all fields required')
            }


            const updatNote = await axiosInstance.put(`/notes/${id}`, data, { new: true })

            if (!updatNote) {
                console.log('error in updating')
                toast.error('error in updating')
            }

            console.log('note updated successfully')
            toast.success('note updated successfully')
        } catch (error) {
            console.log('error updating note', error)
            toast.error('error updating note')
        }
    }

    useEffect(() => {

        const getTheNote = async () => {
            console.log(id)
            try {
                const theNote = await axiosInstance.get(`/notes/${id}`)
                if (!theNote) {
                    toast.error('error getting the note')
                    return console.log('error getting the note')
                }

                console.log(theNote.data.queryNote)
                setNote(theNote.data.queryNote)

                setTextInput(theNote.data.queryNote.title)
                setTextareaText(theNote.data.queryNote.content)

                console.log('successfully note grabed')
                toast.success('successfully note grabed')
            } catch (error) {
                console.log('error in getting the note')
                toast.error('error in getting the note')
            }
        }
        getTheNote()

    }, [id])

    return (
        <div className='container'>

            {!note &&
                <div className="flex">
                    <h1>Loading.......</h1>
                </div>
            }

            {note &&
                <>
                    <div className="flex flex-row justify-between ">
                        <h2 className='m-auto p-3 rounded-2xl text-2xl text-blue-400 font-bold flex justify-between'>
                            Update your Note...
                        </h2>
                        <Link to='/' className='m-auto text-white bg-blue-400 rounded-2xl px-8 flex justify-between'>
                            Goo Back <IoReturnUpBack size={28} color='yellow' />
                        </Link>
                    </div>

                    <div className="container flex flex-col bg-red-500 m-auto">
                        <input className='pl-2 text-2xl bg-yellow-600 rounded-2xl text-red-200 mb-2' type="text" name="title" value={textInput} onChange={(e) => setTextInput(e.target.value)} />
                        <br /><br />
                        <textarea className='pl-2 text-2xl bg-yellow-600 rounded-2xl text-red-200 min-h-48 mb-2' name="content" value={textareaText} onChange={(e) => setTextareaText(e.target.value)} >

                        </textarea>
                        <br /><br />
                        <button className='text-2xl text-white p-3 bg-green-600 flex justify-center mb-2 rounded-2xl' onClick={findNoteAndUpdate}>Update & Save changes</button>

                        <button className='text-2xl text-white p-3 bg-green-600 flex justify-center mb-2 rounded-2xl' onClick={setFields}>set set  & Save changes</button>

                    </div>
                </>
            }

        </div>
    )
}

export default NoteEdit