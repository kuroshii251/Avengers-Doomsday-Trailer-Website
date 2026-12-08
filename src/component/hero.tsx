
import { useEffect, useState } from "react";
import herobackground from "../assets/backgroundhero.jpg"
import logo from "../assets/logo.png";


export default function Hero(){
    const [timeCountdown, setTimeCountdown] = useState('');

    const handleCountdown = () => {
        let currentTime = new Date();
        let nextTime = new Date("2026-12-16");

        let minuscountdown = Number(nextTime) - Number(currentTime);

        let days = Math.floor(minuscountdown/(1000 *60 * 60 * 24));
        let hours = Math.floor((minuscountdown/(1000 * 60 * 60) % 24));
        let minutes = Math.floor((minuscountdown/(1000 * 60) % 60));
        let seconds = Math.floor((minuscountdown/(1000) % 60));

        if(minuscountdown < 0 ){
            return;
        }
        return `${days} : ${hours} : ${minutes} : ${seconds}`;
    }


    useEffect(() => {
        let timer = setInterval(() => {     
            setTimeCountdown(handleCountdown());

        }, 1000);
                    return() => clearInterval(timer);

    }, []);


    return (    
        <>
        <div className="flex flex-col justify-center items-center min-h-screen" id="home">
            <div className="">
                
                        <img src={herobackground} className="lg:w-700 lg:h-150 w-300 h-145 object-cover" alt="" />

            </div>

        <div className="absolute flex flex-col justify-center p-5 space-y-10">

         <img src={logo} className="lg:w-80 w-60 mx-auto" alt="" />
                              <p className="text-white text-md font-semibold lg:w-170 w-110 text-center">Disclaimer: This's a fanpage for introducing Avengers Doomsday and this's a fan based project, and also not affiliated with Marvel Studios, The Walt Disney Company, or Kevin Feige</p>

            <h1 className="text-center font-bold lg:text-3xl text-2xl science-gothic text-white">December, 16 2026</h1>
            
                <div className="bg-red-800 p-4 w-80 mx-auto flex justify-center rounded-lg">
                                {timeCountdown  ? (

                <h1 className="text-white science-gothic text-4xl font-bold">{timeCountdown}</h1>
                      ): (
                          <a href="https://m.21cineplex.com/id/movies/26ADOY" className="text-white science-gothic lg:text-4xl text-2xl font-bold">Watch Now!</a>
                      )}
                      

                </div>

            
        </div>
           
            </div>


        </>
    )
}