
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
                
                        <img src={herobackground} className="lg:w-full lg:h-300 w-300 h-250 object-cover" alt="" />

            </div>

        <div className="absolute flex flex-col justify-center p-5 space-y-10">

         <img src={logo} className="lg:w-80 w-60 mx-auto" alt="" />
                              <p className="text-white text-md font-semibold lg:w-170 w-auto text-center">Disclaimer: This's a fanpage for introducing Avengers Doomsday and this's a fan based project, and also not affiliated with Marvel Studios, The Walt Disney Company, or Kevin Feige</p>

            <h1 className="text-center font-bold lg:text-3xl text-2xl science-gothic text-white">December, 18 2026</h1>
            
                <div className="bg-red-800 p-4 lg:w-90 w-auto mx-auto flex justify-center rounded-lg">
                                {timeCountdown  ? (

                <h1 className="text-white science-gothic lg:text-4xl text-3xl font-bold">{timeCountdown}</h1>
                      ) : (
                          <a href="https://www.imdb.com/title/tt21357150/" className="text-white science-gothic lg:text-4xl text-2xl font-bold">Watch Now!</a>
                      )}
                      

                </div>

            
        </div>
           
            </div>


        </>
    )
}