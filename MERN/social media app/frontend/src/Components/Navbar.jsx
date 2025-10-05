// import React from "react";
// import logo1 from "../assets/socialLogo.png";
// import logo2 from "../assets/logo2.png";
// import { useSelector } from "react-redux";
// import { useEffect } from "react";

// function Navbar() {

//     const {userData} = useSelector((state) => state.user);
//     // useEffect(() => {
//     //     console.log(userData);
//     // })

//   return (
//     <div className="w-full h-[70px] bg-white border-b border-gray-200 shadow-sm flex items-center justify-between px-6">
//       {/* Logo */}
//       <div className="flex items-center gap-2">
//         <img src={logo1} alt="logo" className="w-[40px]" />
//         <h1 className="text-xl font-semibold text-gray-800">Scaler Gram</h1>
//       </div>

//       {/* Search Bar */}
//       <div className="hidden md:flex items-center w-[40%] h-[40px] border border-gray-300 rounded-lg px-3 bg-gray-50 focus-within:border-gray-400 focus-within:ring-1 focus-within:ring-gray-300 transition">
//         <input
//           type="text"
//           placeholder="Search..."
//           className="w-full bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400"
//         />
//       </div>

//       {/* Profile + Actions */}
//       <div className="flex items-center gap-5">
//         <button className="text-sm font-medium text-gray-700 hover:text-gray-900">
//           Home
//         </button>
//         <button className="text-sm font-medium text-gray-700 hover:text-gray-900">
//           Explore
//         </button>
//         <button className="text-sm font-medium text-gray-700 hover:text-gray-900">
//           Messages
//         </button>

//         <div className="w-10 h-10 rounded-full bg-gray-300">
//             {/* {userData.name} */}
//             {userData && userData.user && userData.user.name ? userData.user.name : (userData && userData.name ? userData.name : '')}
//         </div>
//       </div>
      
//     </div>
//   );
// }

// export default Navbar;




// src/components/NavDesign.jsx
import React from "react";
import { GoHomeFill } from "react-icons/go";
import { FiSearch, FiPlusSquare } from "react-icons/fi";
import { RxVideo } from "react-icons/rx";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";


function Navbar() {
  const {userData} = useSelector((state) => state.user);
  const navigate = useNavigate();
  // const userName = userData && userData.user && userData.user.name ? userData.user.name : (userData && userData.name ? userData.name : '');
  return (
    <div
      className="
        w-[90%] lg:w-[40%] h-[70px] 
        bg-white rounded-full
        fixed bottom-5 left-1/2 -translate-x-1/2
        flex justify-around items-center
        shadow-[0_6px_20px_rgba(0,0,0,0.15)]
        px-4
        z-[100]
      "
    >
      
      {/* Icons */}
      <GoHomeFill className="text-neutral-700 cursor-pointer w-[24px] h-[24px] hover:text-black" onClick={() => navigate('/home')}/>
      <FiSearch className="text-neutral-700 cursor-pointer w-[24px] h-[24px] hover:text-black" />
      <FiPlusSquare className="text-neutral-700 cursor-pointer w-[24px] h-[24px] hover:text-black" />
      <RxVideo className="text-neutral-700 cursor-pointer w-[26px] h-[26px] hover:text-black" />

      {/* Avatar */}
      <div className="w-[40px] h-[40px] rounded-full overflow-hidden border border-neutral-300 cursor-pointer"
       onClick={() => navigate(`/profile/${userData?.userName}_${userData?._id}`)}
      >
        <img  alt="Profile" className="w-full h-full object-cover" />
      </div>
      {/* <h1>{userData && userData.user && userData.user.name ? userData.user.name : (userData && userData.name ? userData.name : '')}</h1> */}
      <h1>{userData?.userName}</h1>
    </div>
  );
}

export default Navbar;
