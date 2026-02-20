import React from 'react'
import { Link } from 'react-router-dom'
import { IoIosAppstore } from "react-icons/io";

import { FaRegSquarePlus } from "react-icons/fa6";


const HeadNav = () => {
    return (
        <div className='py-8 bg-blue-600 mb-2'>

            <ul className='flex justify-between'>
                <Link to={"/"}><li className='text-2xl flex row-auto ml-8 text-white'><IoIosAppstore size={38} color='white' />Taking Note App</li></Link>
                <Link to={"/create"}><li className='text-2xl justify-items-center flex row-auto mr-8 text-white'><FaRegSquarePlus size={38} color='white' />Create Note</li></Link>
            </ul>
        </div>
    )
}

export default HeadNav