import logo from "../assets/logo.png"

export default function Footer(){
    return (
        <>

<div className="flex flex-col justify-center bg-black h-100 p-5">
                <div className="flex flex-col justify-center items-center">

                    <div className="lg:w-100 w-auto space-y-5">
                                            <img src={logo} className="w-50 mx-auto" alt="" />

                        <p className="font-semibold text-gray-500 text-center">Menu</p>
                        <div className="space-x-5 flex text-center">
                            
  <div className="">
                        <a href="#home" className="text-white lg:text-md text-sm font-semibold hover:text-red-500">Homepage</a>

                        </div>
                        <div className="">
                          <a href="#about" className="text-white lg:text-md  text-sm font-semibold hover:text-red-500  ">About Movie</a>

                        </div>
                        <div className="">
                        <a href="#trailer" className="text-white lg:text-md  text-sm font-semibold hover:text-red-500">Film Trailer</a>

                        </div>

                        <div className="">
                        <a href="#news" className="text-white lg:text-md  text-sm font-semibold hover:text-red-500">News</a>  

                        </div>
                        </div>
                        <p className="text-white font-semibold text-center lg:text-md text-sm">Avangers Doomsday Fanpage <br /> Made by Kuro </p>
                      

                    </div>
                    

                </div>
</div>
   
        </>
    )
}