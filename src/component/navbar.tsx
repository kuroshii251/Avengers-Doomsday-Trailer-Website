import { useState } from "react";
import logo from "../assets/logo.png";

export default function Navbar(){
    const [navbar,setNavbar] = useState(false);

    return (
        <>
            <div className="flex flex-wrap block justify-between items-center p-6 bg-black">
                <div className="">
                    <img src={logo} className="w-30" alt="" />
                </div>
                <div className="lg:hidden block ">
                    <button onClick={() => setNavbar(!navbar)} className="cursor-pointer">
                        <i className="fa-solid fa-bars text-white text-2xl"></i></button>
                </div>

                <div className={`${navbar ? "block": "hidden"} w-full  lg:flex lg:items-center lg:w-auto gap-3 lg:mt-0 mt-5 lg:space-y-0    space-y-5`}>
                    <div className="">
                    <a href="#home" className="text-white font-semibold hover:text-red-500">Homepage</a>

                    </div>
                    <div className="">
                                            <a href="#about" className=" text-white font-semibold hover:text-red-500">About Movie</a>

                    </div>
                    <div className="">
                                            <a href="#trailer" className=" text-white font-semibold hover:text-red-500">Film Trailer</a>

                    </div>
                    <div className="">
                    <a href="#news" className="font-semibold text-white hover:text-red-500">News</a>

                    </div>
                </div>


        </div>

        </>
    )
}