import React, { useEffect, useState } from 'react'
import { axiosInstance } from '../lib/axios.js'
import { FaBeer } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { IoCreateSharp } from "react-icons/io5";
import { RiDeleteBin5Line } from "react-icons/ri";
import { FaRegSquarePlus } from "react-icons/fa6";


const NoteHome = () => {


    const [notes, setNotes] = useState([])
    const [loading, setLoading] = useState(true)

    // 2. On utilise useEffect pour charger les données au montage du composant
    useEffect(() => {
        const fetchNotes = async () => {
            try {


                const response = await axiosInstance.get('/notes')
                // Axios stocke les données dans .data
                if (!response.data.notes || response.data.notes.length == 0) {
                    return setNotes('')
                }


                setTimeout(() => {
                    setNotes(response.data.notes)
                    setLoading(false)
                }, 3000)
                // console.log(response.data.notes[0])
                // console.log(notes.length)
            } catch (error) {
                setNotes('')
                console.error("Erreur lors de la récupération :", error)
                console.log(notes.length)
            }
        }
        fetchNotes()
    }, []) // Le tableau vide [] signifie "exécuter une seule fois"


    useEffect(() => {
        console.log("##########################")
        console.log(notes.length)

        console.log("Le state 'notes' a été mis à jour :", notes);
    }, [notes]); // S'exécutera dès que 'notes' change

    // const n = axiosInstance.get('/notes')

    return (
        <div className='bg-red-950 bg-transparent top-8'>
            {/* NoteHome */}

            <div className="bg-red-600 text-white font-serif px-3 py-4">

                <h2>Taking Notes App</h2>
            </div>


            {/* {loading && <div>
                <h1>We are loading</h1>
            </div>} */}


            {/* check for notes then display them */}
            {notes && <div className="flex grid-cols-3 justify-center items-center md:px-4 md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 space-y-4 md:space-y-0">

                {notes.map((note) => (
                    <div key={note.id || note._id} className="card bg-yellow-600 m-4 p-4 rounded-3xl ">
                        <Link to={`/view/${note._id}`}>
                            <h3 className='text-cyan-100 font-bold font-serif'>{note.title}</h3>
                            <p>{note.content}</p>
                        </Link>
                        <div className="flex justify-between bg-slate-500 rounded-2xl py-1 px-2">

                            <Link to={`/edit/${note._id}`}>
                                <h3 className='text-yellow-100'>
                                    Edit Note <IoCreateSharp size={18} color='white' />
                                </h3>
                            </Link>

                            <Link to={`/delete/${note._id}`}>
                                <h3 className='text-yellow-100'>
                                    Delete Note <RiDeleteBin5Line size={18} color='white' />
                                </h3>
                            </Link>
                        </div>
                    </div>
                ))}

            </div>}



            {/* NO NOTES FOUND  */}
            {/* {!notes && <div className='container m-auto  bg-slate-100 pb-20'> */}
            {loading && <div className='container m-auto  bg-slate-100 pb-20'>

                <h1 className='text-red-900 font-bold p-8 text-4xl'>Loading... please waite</h1>
                {/* <Link to='/create' className='m-auto p-3 rounded-2xl bg-blue-400 text-2xl text-green-950 font-bold flex justify-items-center'>
                    Create New Notes <FaRegSquarePlus size={38} color="green" />
                </Link> */}


            </div>
            }









            {/* end of the wrapper  */}
        </div>
    )
}

export default NoteHome