import React, { useEffect, useState } from 'react'
import HeadNav from '../components/HeadNav'
import { axiosInstance } from '../lib/axios'
import { Link, useParams } from 'react-router-dom'
import { FaBeer } from "react-icons/fa";
import { IoCreateSharp } from "react-icons/io5";
import { RiDeleteBin5Line } from "react-icons/ri";
import { IoReturnUpBack } from "react-icons/io5";



const NoteDelete = () => {

    const [note, setNote] = useState([])
    const [notes, setNotes] = useState([])
    const { id } = useParams();

    useEffect(() => {
        // console.log(id)
        const getTheNote = async () => {


            try {
                const getTheNote = await axiosInstance.get(`/notes/${id}`)
                console.log(getTheNote.data)
                setNote(getTheNote.data.queryNote)
            } catch {
                console.log('no notes found my friend')
                setNote('')
            }
        }
        getTheNote()
    }, [id])


    const DeleteIt = async () => {

        console.log('dhlqsjljdqlsjd')
        try {
            const deletTheNote = await axiosInstance.delete(`/notes/${id}`)
            // if (deletTheNote) {
            // }
            console.log('note deleted successfully')
            setNote('')
        } catch {
            console.log('error in deleting the not')
            setNote('')
        }
    }


    return (
        <div className='container'>


            {!note &&
                <div className="flex bg-green-200 p-6  grid-cols-3 justify-center items-center md:px-4 md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 space-y-4 md:space-y-0">
                    <h1 className='text-violet-950 text-2xl font-bold'>TherE is No note to delete -- return and sellect another note</h1>
                    <Link to={`/`}>
                        <h3 className='text-yellow-600 justify-items-center flex text-2xl p-3 font-bold bg-green-300 rounded-2xl shadow-xl'>
                            Goo Back <IoReturnUpBack size={38} color='blue' />
                        </h3>
                    </Link>
                </div>

            }

            {/* if there is note so do this  */}
            {note && <div className="flex grid-cols-3 justify-center items-center md:px-4 md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 space-y-4 md:space-y-0">

                {
                    <div key={note.id || note._id} className="card bg-yellow-600 m-4 p-4 rounded-3xl ">
                        <h3 className='text-cyan-100 font-bold font-serif'>{note.title}</h3>
                        <p>{note.content}</p>
                        <div className="flex justify-between bg-slate-500 rounded-2xl py-1 px-2">

                            <Link to={`/`}>
                                <h3 className='text-yellow-500'>
                                    Cancel <IoReturnUpBack size={18} color='yellow' />
                                </h3>
                            </Link>
                            <button>
                                <h3 className='text-yellow-100'>
                                    Delete Note <RiDeleteBin5Line onClick={DeleteIt} size={18} color='white' />
                                </h3>
                            </button>
                        </div>
                    </div>
                }

            </div>}

        </div>

    )
}

export default NoteDelete
