
// import React from "react";
// import { assets } from "../assets/assets";
// import { Link } from "react-router-dom";
// import { useClerk, UserButton } from "@clerk/react";

// const Navbar = () => {

//   const { openSignin } = useClerk()
//   const { isSignedIn , user } = useClerk()
//   return (
//     <div className="flex items-center justify-between mx-4 py-3 lg:mx-44"> 
//     <Link to="/"><img 
//         className="w-32 sm:w-44"
//         src={assets.logo}
//         alt="Logo"  /></Link>
      
    
//       {
//         isSignedIn?
       

//         <button onClick = {()=>openSignin({})} className="bg-black text-white flex items-center gap-4 px-4 py-2 sm:px-8 sm:py-3 text-sm rounded-full">
//             Get started
//           <img className="w-3 sm:w-4" src={assets.arrow_icon} alt="Arrow" />
//         </button>
//       }
//     </div>
//   )
// }

// export default Navbar;



import React from 'react'
import { Link } from 'react-router-dom'
import { useClerk, useUser, UserButton } from '@clerk/react'
import { assets } from '../assets/assets'

const Navbar = () => {
  const { openSignIn } = useClerk()
  const { isSignedIn } = useUser()

  return (
    <div className='flex items-center justify-between mx-4 py-3 lg:mx-44'>

      <Link to='/'>
        <img className='w-32 sm:w-44' src={assets.logo} alt="Logo" />
      </Link>

      {isSignedIn ? (
        <div>
          <UserButton />
        </div>
      ) : (
        <button
          onClick={() => openSignIn({})}
          className='bg-zinc-800 text-white flex items-center gap-4 px-4 py-2 sm:px-8 sm:py-3 text-sm rounded-full'
        >
          Get started
          <img
            className='w-3 sm:w-4'
            src={assets.arrow_icon}
            alt="Arrow"
          />
        </button>
      )}

    </div>
  )
}

export default Navbar