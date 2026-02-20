import React, { useState } from 'react'
import { axiosInstance } from '../lib/axios'
import toast, { Toaster } from 'react-hot-toast';
import { IoReturnUpBack } from 'react-icons/io5';
import { Link } from 'react-router-dom';


const NoteCreate = () => {

    const [inputText, setInputText] = useState('')
    const [textareaText, setTextareaText] = useState('')

    const createTheNote = async (e) => {
        e.preventDefault
        // console.log("button working properly")
        // console.log({
        //     title: inputText,
        //     content: textareaText
        // })

        try {
            const data = {
                title: inputText,
                content: textareaText
            }

            // if (!title?.trim() || !content?.trim()) {
            if (!data.title?.trim() || !data.content?.trim()) {
                toast.error('all fields are required......')
                return console.log("all fields are required......")
            }

            const createdNote = await axiosInstance.post('/notes', data)

            if (!createdNote) return console.log('sorry note not created check again')

            toast.success('A Note hase Been Created')
            console.log(createdNote.data.newNote)
            console.log("Note created successfully")

        } catch (error) {
            console.log("error in creating New Note")
        }
    }

    const clearFields = async (e) => {
        e.preventDefault
        setInputText('')
        setTextareaText('')
        toast.success('Fields cleared.....')
    }
    return (
        <div className="bg-red-950">
            <div className='container px-8 justify-center flex m-auto flex-col py-10 bg-yellow-500'>


                {/* <h2 className='text-black text-2xl font-bold'> */}
                <div className="flex flex-row justify-between ">
                    <h2 className='m-auto p-3 rounded-2xl text-2xl text-white font-bold flex justify-between'>
                        Create your first Note...
                    </h2>
                    <Link to='/' className='m-auto text-white bg-blue-400 rounded-2xl px-8 flex justify-between'>
                        Goo Back <IoReturnUpBack size={28} color='yellow' />
                    </Link>
                </div>

                <input onChange={(e) => setInputText(e.target.value)} type="text" placeholder='titile' name="title" value={inputText} className='zinp text-2xl px-2 rounded-2x bg-yellow-700 text-white m-2' />
                <br /> <br />
                <textarea onChange={(e) => setTextareaText(e.target.value)} placeholder='content' name="content" value={textareaText} className='zinp text-2xl min-h-48 px-2 rounded-2x bg-yellow-700 text-white m-2'>dsdds</textarea>
                <br /> <br />
                <button className='bg-green-700 text-white p-4 text-2xl m-2 rounded-2xl flex-shrink-0' onClick={createTheNote}>Create Note</button>

                <button className='bg-violet-700 text-white p-4 text-2xl m-2 rounded-2xl flex-shrink-0' onClick={clearFields}>Create Note</button>



            </div>
        </div>
    )
}

export default NoteCreate