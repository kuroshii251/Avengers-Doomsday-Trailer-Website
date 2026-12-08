export default function Trailer(){
    return (
        <>
        <div className="flex flex-col justify-center items-center min-h-screen bg-black">
            <div className="space-y-15">
                <h1 className="text-center text-white text-5xl font-bold">Trailer</h1>
                <iframe width="800" className="rounded-xl" height="450" src="https://www.youtube.com/embed/Wb8Tq_HD4E8?si=rHTv3Qza_5THBFTb" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>

        </div>
        
        </>
    )
}