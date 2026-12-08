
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

        return `${days} : ${hours} : ${minutes} : ${seconds}`;
    }

    useEffect(() => {
        let timer = setInterval(() => {
            setTimeCountdown(handleCountdown());

        }, 1000);
                    return() => clearInterval(timer);

    }, [])

    return (    
        <>
        <div className="flex flex-col justify-center items-center  min-h-screen">
            <div className="background-hero">
                        <img src={herobackground} alt="" />

            </div>

        <div className="absolute flex flex-col justify-center p-5">
         <img src={logo} className="w-80" alt="" />
            <h1 className="text-center font-bold text-3xl text-white">14 December 2026</h1>
            <div className="bg-black p-4 flex justify-center rounded-lg">
                <h1 className="text-white text-3xl font-bold">{timeCountdown}</h1>
            

            </div>
        </div>
           
            </div>


        </>
    )
}