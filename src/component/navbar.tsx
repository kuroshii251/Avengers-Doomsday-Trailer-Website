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
                    <a href="#home" className="text-white font-semibold">Home</a>
                    <a href="#about" className=" text-white font-semibold">About</a>
                    <a href="#trailer" className=" text-white font-semibold">Trailer</a>
                    <a href="#characterrs" className="text-white font-semibold">Characters</a>
                    <a href="#news" className="font-semibold text-white">News</a>
                </div>

            </div>

        </div>

        </>
    )
}