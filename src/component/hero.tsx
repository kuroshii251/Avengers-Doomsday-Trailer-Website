
import { useEffect, useState } from "react";
import herobackground from "../assets/backgroundhero.jpg"
import logo from "../assets/logo.png";


export default function Hero(){
    const [timeCountdown, setTimeCountdown] = useState('');

    const handleCountdown = () => {
        let currentTime = new Date();
        let nextTime = new Date("2026-12-18");

        let minuscountdown = Number(nextTime) - Number(currentTime);

        let days = Math.floor(minuscountdown/(1000 *60 * 60 * 24));
        let hours = Math.floor((minuscountdown/(1000 * 60 * 60) % 24));
        let minutes = Math.floor((minuscountdown/(1000 * 60) % 60));
        let seconds = Math.floor((minuscountdown/(1000) % 60));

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
        <div className="flex flex-col justify-center items-center min-h-screen" id="homepage">
            <div className="background-hero">
                        <img src={herobackground} alt="" />

            </div>

        <div className="absolute flex flex-col justify-center p-5 space-y-10">
         <img src={logo} className="w-80 mx-auto" alt="" />
         
            <h1 className="text-center font-bold text-3xl science-gothic text-white">December, 18 2026</h1>
                <div className="bg-red-800 p-4 flex justify-center rounded-lg">
                                {timeCountdown  ? (

                <h1 className="text-white science-gothic text-4xl font-bold">{timeCountdown}</h1>
                      ): (
                          <h1 className="text-white science-gothic text-4xl font-bold">tess</h1>
                      )}

                </div>
            
        </div>
           
            </div>


        </>
    )
}