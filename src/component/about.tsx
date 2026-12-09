import photo from "../assets/about.jpg"

export default function About(){
    return (
        <>
        <div className="flex flex-col justify-center bg-black min-h-screen items-center space-y-20 pt-20 pb-20" id="about">
              <h1 className="text-white font-bold text-5xl text-center">About This Movie</h1>

            <div className="">
                <div className="grid lg:grid-cols-2 grid-cols-1 p-5 place-items-center items-center">
                    <div className="">
                        <img src={photo} className="w-100" alt="" />

                    </div>

                    <div className="">
                        <div className="">
                            <p className="text-gray-500 text-lg font-semibold">Story</p>
                            <p className="text-white text-md">
Doomsday tells the story of a major threat that disrupts the balance of the multiverse—a collection of various universes. Superheroes, who previously led their own separate lives and pursued their own individual adventures, must now unite to confront a crisis that threatens the very existence of their worlds.
                            </p>
                        </div>
                        <div className="mt-3">
                        <p className="text-lg font-semibold text-gray-500">Producers</p>
                        <p className="text-md text-white ">Kevin Feige, Louis D’Esposito, Jonathan Schwartz</p>

                        </div>

                         <div className="mt-3">
                        <p className="text-lg font-semibold text-gray-500">Directors</p>
                        <p className="text-md text-white ">Joe Russo and Anthony Russo</p>

                        </div>
                         <div className="mt-3">
                        <p className="text-lg font-semibold text-gray-500">Cast</p>
                        <p className="text-md text-white ">Robert Downey Jr., Chris Evans, Chris Hemsworth, Pedro Pascal, Paul Rudd, Anthony Mackie, Florence Pugh, Vanessa Kirby, Ebon Moss-Bachrach, Wyatt Russell, Channing Tatum, Simu Liu, Hayley Atwell, Tom Hiddleston, James Marsden, Joseph Quinn, Sebastian Stan, David Harbour, Letitia Wright, Lewis Pullman, Kelsey Grammer, Kathryn Newton, Danny Ramirez, Winston Duke, Alan Cumming, Hannah John-Kamen, Rebecca Romijn, Hailee Steinfeld, Tenoch Huerta Mejia, Mabel Cadena, Alex Livinalli, Ian McKellen, Patrick Stewart</p>

                        </div>

                    </div>

                </div>
            </div>


        </div>
        
        </>
    )
}