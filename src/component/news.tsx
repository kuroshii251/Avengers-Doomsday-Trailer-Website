import { useEffect, useState } from "react"
import axios from "axios";


export default function News(){
    const [data, setData] = useState([]);
    const API_KEY = import.meta.env.VITE_API_KEY;
   
    useEffect(() => {
        const getData = async () => {
            try {
                const res = await axios.get("https://api.worldnewsapi.com/search-news?text=Avengers:Doomsday&language=en&offset=7&number=3", {
                    headers: {
                        "x-api-key": API_KEY
                    },
        });
                setData(res.data.news);
                console.log(res.data.news);
            } catch(err){
                console.error(err);
            }
        }
        getData();
    }, []);
    return (
        <>

        <div className="flex flex-col items-center justify-center bg-black min-h-screen pt-20"  id="news">
            <h1 className="text-5xl font-bold text-white text-center pb-10">Latest News</h1>
            <div className="grid lg:grid-cols-2 grid-cols-1 lg:pt-0 pt-10 p-5 space-x-3">
                {data.slice(0,1).map((item) => (
  <>
   <div className="bg-white lg:w-200 w-100 lg:h-100 h-80 rounded-xl" key={item.id}>
                    <img src={item.image} className="w-full h-full object-cover rounded-lg " alt="" />
                </div>
                <a href={item.url} className="absolute lg:translate-y-50 translate-y-40  w-150 h-40 p-4">
                    <h1 className="font-semibold text-white text-sm lg:text-sm">{item.author}</h1>
                    <h1 className="text-white font-semibold lg:text-2xl text-md lg:w-130 w-92">{item.title}</h1>
                    <p className="text-white lg:line-clamp-3 lg:w-180 w-90 text-sm lg:text-md line-clamp-2">{item.text}</p>

                </a>
  </>

                ))}
             
               

                <div className="flex lg:justify-end pt-5">
                    <div className="space-y-5">
                        {data.map((items) => (
   <div className="p-3 w-100 bg-zinc-950 rounded-lg" key={items.id}>
                            <div className="flex justify-between items-center">
                            <h1 className=" font-semibold text-xs text-gray-500">{items.author}</h1>
                            <h1 className=" font-semibold text-xs text-gray-500">{items.publish_date}</h1>

                            </div>
                            <div className="flex gap-3  pt-5">
                                <img src={items.image} className="w-20 h-20 object-cover" alt="" />
                                <a href={items.url} className="text-white font-semibold text-sm hover:text-red-500">{items.title}t</a>
                            </div>

                        </div>
                        ))}
                     

                        
                    </div>

                </div>
             
            </div>
        </div>
        </>
    )
}


