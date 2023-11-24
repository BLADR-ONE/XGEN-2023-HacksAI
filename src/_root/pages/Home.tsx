/*
* TODO: option to upload a new book
* */
import {Fade, Slide} from "react-awesome-reveal";
import { Button } from "@/components/ui/button"


const Home = () => {
    return (
            <Fade className={"w-full h-full"}>
                <div className="w-full h-full overflow-hidden relative flex items-center justify-center">
                    <div className="gradient-filter h-full w-full absolute left-0 top-0 z-10"></div>
                        <img src="/assets/cover.png" className="bg-cover absolute z-1"></img>
                    <div className="w-[80%] h-[80%] z-20 flex">
                        <div className={"h-full w-[50%] p-6 relative  "}>
                            <div className=" h-full w-full ">
                                <Slide><p className={"text-8xl text-white text-left font-bold"}>Biblioteca Lui Costache</p></Slide>
                                <Fade delay={'100'}><div className="border-2 border-white rounded-lg mt-16 mb-16 w-[80%] ml-2"></div></Fade>
                                <Fade delay={'150'}>
                                    <p className={"text-2xl text-white mr-32 mb-10 text-left"}> Bibliotecarul tău personal, care te ajută să înțelegi
                                tot ce citești și discută cu tine despre orice carte!</p>
                                </Fade>

                                <Fade delay={'180'}>
                                    <p className={"text-2xl text-white mr-32 text-left"}> Procesul e simplu, doar încarcă un fișier PDF și
                                    prietenul tău îl va citi și îi va face o scurtă analiză, apoi vei putea discuta cu el.</p>
                                </Fade>

                                <Fade delay={'500'}>
                                    <Button variant:  className={"mt-10"}>Începe</Button>
                                </Fade>
                            </div>
                        </div>
                        <div className={"h-full w-[50%] p-6 relative"}>
                            <div className=" h-full w-full"></div>
                        </div>
                    </div>
                </div>
            </Fade>

    )
}
export default Home
