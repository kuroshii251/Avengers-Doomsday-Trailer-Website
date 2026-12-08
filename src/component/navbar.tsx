import logo from "../assets/logo.png";

export default function Navbar(){
    return (
        <>
        <div className="flex flex-col p-5 bg-black">
            <div className="flex justify-between items-center">
                <div className="">
                    <img src={logo} className="w-full h-15" alt="" />
                </div>

                <div className="space-x-5">
                    <a href="#home" className="text-white font-semibold hover:text-red-500">Homepage</a>
                    <a href="#about" className=" text-white font-semibold hover:text-red-500">About Movie</a>
                    <a href="#trailer" className=" text-white font-semibold hover:text-red-500">Film Trailer</a>
                    <a href="#news" className="font-semibold text-white hover:text-red-500">News</a>
                </div>

            </div>

        </div>

        </>
    )
}