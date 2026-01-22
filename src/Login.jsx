import React from "react";
import logo from "./assets/download.png";
import bg from "./assets/images_2.jpg";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigater = useNavigate();

  return (
    <div
      className="min-h-screen flex items-start justify-center lg:justify-end bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bg})`}}
    >
      <div
        className="
          mt-24
          m-8 sm:mr-8 md:mr-16
          w-11/12 sm:w-96
          p-6
          justify-center
          bg-white/20 backdrop-blur-md
          rounded-xl
          flex flex-col items-center
          gap-4
        "
      >
        <h3 className="text-3xl font-bold text-white text-center">Login</h3>

        <img
          className="w-24 h-24 sm:w-28 sm:h-28 rounded-full"
          src={logo}
          alt="logo"
        />

        <form className="w-full flex flex-col items-center gap-4" onSubmit={()=> navigater("/dashboard")}>
          <div className="w-full">
            <label className="text-white font-medium" htmlFor="name">
              Name :
            </label>
            <input
              type="text"
              required
              id="name"
              name="name"
              placeholder="Enter your name"
              className="w-full h-10 px-3 mt-1 text-sm rounded-md border border-gray-300 bg-white/90 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="w-full">
            <label className="text-white font-medium" htmlFor="password">
              Password  :
            </label>
            <input
              type="password"
              id="password"
              required
              name="password"
              placeholder="Enter your password"
              className="w-full h-10 px-3 mt-1 text-sm rounded-md border border-gray-300 bg-white/90 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            // onClick={() => navigater("/dashboard")}
            className="w-full mt-4 py-2 text-lg rounded-lg bg-[rgb(15,28,104)] text-white hover:scale-105 transition-transform duration-300"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;



// import React from "react";
// import logo from "./assets/download.png";
// import bg from "./assets/images_2.jpg";
// import { useNavigate } from "react-router-dom";


// function Login() {

//    const navigater = useNavigate()
    
//     return (
//         <>
//             <div
//                 className="min-h-screen bg-cover bg-center bg-no-repeat"
//                 style={{ backgroundImage: `url(${bg})` }}
//             >
//                 <div
//                     className="
//   h-96
//     w-72
//     border border-white
//     flex flex-col justify-center
//     text-center gap-2

//     absolute
//     top-36
//     right-24

//     md:right-16
//     sm:right-8
// "
//                 >
//                     <h3 className="text-3xl font-bold text-white">Login</h3>

//                     <img
//                         className="w-25 h-25 rounded-full mx-auto"
//                         src={logo}
//                         alt="logo"
//                     />

//                     <form>
//                         <label
//                             className="text-medium font-medium text-white mr-45"
//                             htmlFor="name"
//                         >
//                             Name:
//                         </label>
//                         <br />
//                         <input
//                             type="text"
//                             id="name"
//                             name="name"
//                             placeholder="enter your name"
//                             className="w-4/5 h-7.5 px-3 text-sm rounded-md border border-gray-300 bg-white/90 focus:ring-2 focus:ring-blue-500 focus:outline-none"
//                         />

//                         <br />
//                         <br />
//                         <label
//                             className="text-medium font-medium text-white mr-40"
//                             htmlFor="password"
//                         >
//                             Password:
//                         </label>
//                         <br />
//                         <input
//                             type="text"
//                             id="name"
//                             name="name"
//                             placeholder="enter your name"
//                             className="w-4/5 h-7.5 px-3 text-sm rounded-md border border-gray-300 bg-white/90 focus:ring-2 focus:ring-blue-500 focus:outline-none"
//                         />
//                     </form>
//                     <button onClick={()=>navigater("/dashboard")} className="w-50 mt-5 mx-auto text-[20px] hover:scale-105 rounded-[10px] bg-[rgb(15,28,104)] text-[#ccc]">
                    
//                         Login
//                     </button>
//                 </div>
//             </div>
//         </>
//     );
// }

// export default Login;


