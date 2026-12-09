export default function Trailer(){
    return (
        <>
        <div className="flex flex-col justify-center items-center min-h-screen bg-black" id="trailer">
            <div className="space-y-15">
                <h1 className="text-center text-white text-5xl font-bold">Trailer</h1>
                <iframe className="rounded-xl lg:w-200 lg:h-120 w-auto h-80"  src="https://www.youtube.com/embed/Wb8Tq_HD4E8?si=rHTv3Qza_5THBFTb" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
            </div>

        </div>
        
        </>
    )
}