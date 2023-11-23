/*
* TODO: option to upload a new book
* */

const Home = () => {
    return (
        <div className="w-full h-full overflow-hidden relative flex items-center justify-center">
            <div className="gradient-filter h-full w-full absolute left-0 top-0 z-10"></div>
                <img src="/assets/cover.png" className="bg-cover absolute z-1"></img>
            <div className="w-[80%] h-[80%] z-20 flex">
                <div className={"h-full w-[50%] p-6 relative"}>
                    <div className=" bg-white h-full w-full">
                        <p>Biblioteca Lui Costache</p>
                    </div>
                </div>
                <div className={"h-full w-[50%] p-6 relative"}>
                    <div className=" bg-white h-full w-full"></div>
                </div>
            </div>
        </div>

    )
}
export default Home
