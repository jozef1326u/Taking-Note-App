import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useParams } from 'react-router-dom'
import { axiosInstance } from '../lib/axios'
import { IoReturnUpBack } from 'react-icons/io5'


const NoteView = () => {


    const [note, setNote] = useState([])

    const [titleText, setTitleText] = useState('')
    const [pText, setPText] = useState('')

    const { id } = useParams()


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

                setTitleText(theNote.data.queryNote.title)
                setPText(theNote.data.queryNote.content)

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
                            Read your Note...
                        </h2>
                        <Link to='/' className='m-auto text-white bg-blue-400 rounded-2xl px-8 flex justify-between'>
                            Goo Back <IoReturnUpBack size={28} color='yellow' />
                        </Link>
                    </div>

                    <div className="container flex flex-col bg-red-500 m-auto">
                        <h1 className='pl-2 text-2xl bg-yellow-600 rounded-2xl text-red-200 mb-2'>
                            {titleText}
                        </h1>
                        <br /><br />
                        <p className='pl-2 text-2xl bg-yellow-600 rounded-2xl text-red-200 min-h-48 mb-2' name="content" onChange={(e) => setTextareaText(e.target.value)} >
                            {pText}
                        </p>

                    </div>
                </>
            }

        </div>
    )
}

export default NoteView