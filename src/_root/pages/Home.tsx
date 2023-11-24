/*
* TODO: option to upload a new book
* */
import {Fade, Slide} from "react-awesome-reveal";
import {Button} from "@/components/ui/button";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {ID} from "appwrite";
import {storage} from "@/lib/appwrite.ts";
import {Navigate, useNavigate} from "react-router-dom";


const Home = () => {

    const navigate = useNavigate();

    function handleSubmit(event: any){
        event.preventDefault();
        if (document.getElementById("upload") === null) return;
        const promise = storage.createFile('65602cded1ef5bfdacb8', ID.unique(), document.getElementById('upload').files[0]);

        promise.then(function (response) {
            console.log(response);
           navigate('/book?ID='+response.$id)
        }, function (error) {
            console.log(error);
        });
    }


    return (
        <Fade className={"w-full h-full"}>
            <div className="w-full h-full overflow-hidden relative flex items-center justify-center">
                <div className="gradient-filter h-full w-full absolute left-0 top-0 z-10"></div>
                <img src="/assets/cover.png" className="bg-cover absolute z-1"></img>
                <div className="w-[80%] h-[80%] z-20 flex">
                    <div className={"h-full w-[50%] p-6 relative  "}>
                        <div className=" h-full w-full ">
                            <Slide><p className={"text-8xl text-white text-left font-bold"}>Biblioteca Lui Costache</p>
                            </Slide>
                            <Fade delay={'100'}>
                                <div className="border-[1px]  border-white rounded-lg mt-16 mb-16 w-[80%] ml-2"></div>
                            </Fade>
                            <Fade delay={'150'}>
                                <p className={"text-2xl text-white mr-32 mb-10 text-left"}> Bibliotecarul tău personal,
                                    care te ajută să înțelegi
                                    tot ce citești și discută cu tine despre orice carte!</p>
                            </Fade>

                            <Fade delay={'200'}>
                                <p className={"text-2xl text-white mr-32 text-left"}> Procesul e simplu, doar încarcă un
                                    fișier PDF și
                                    prietenul tău îl va citi și îi va face o scurtă analiză, apoi vei putea discuta cu
                                    el.</p>
                            </Fade>
                            <Fade delay={'600'} className="flex justify-center">
                                <Dialog>
                                    <DialogTrigger>
                                        <div><Button
                                            className={"h-14 w-60 mt-20 mr-40 bg-black text-2xl text-white hover:bg-gray-900 border-[1px] border-white"}>Începe</Button>
                                        </div>
                                    </DialogTrigger>
                                    <DialogContent className="bg-dark-3">
                                        <DialogHeader>
                                            <DialogTitle>Încarcă-ți cartea aici și de resul se ocupă
                                                Costache</DialogTitle>
                                            <DialogDescription>
                                                Cartea va fi procesată de un model AI antrenat de noi, iar apoi vei
                                                putea vedea diferite remărci pe
                                                marginea cărții, dar și recomandări de lectură pe baza cărții.
                                            </DialogDescription>
                                        </DialogHeader>
                                        <form onSubmit={handleSubmit}>
                                            <label className="block">
                                                <span className="text-gray-700">Alege fișierul</span>
                                                <input type="file" id="upload"  className="mt-1 block w-full"/>
                                            </label>
                                            <div className="flex items-center justify-center">
                                                <Button
                                                    className="left=0 bottom-0 bg-green-400 hover:bg-green-400 mt-4">Continuare</Button>
                                            </div>
                                        </form>
                                    </DialogContent>
                                </Dialog>
                            </Fade>
                        </div>
                    </div>
                    <div className={"h-full w-[50%] p-6 flex relative items-center justify-center flex-col"}>
                        <Fade delay={'400'} className="w-full"><p
                            className={"text-6xl text-white text-center font-bold"}>FAQ</p></Fade>
                        <Fade delay={'400'} className="w-full flex items-center justify-center">
                            <div className="border-[1px] border-white rounded-lg mt-20 mb-8 w-[40%] ml-2"></div>
                        </Fade>
                        <Fade delay={'400'} className="w-full flex items-center justify-center">
                            <div className=" h-[70%] w-[70%] flex items-center justify-center">
                                <Accordion className="w-full text-2xl" type="single" collapsible>
                                    <AccordionItem value="item-1">
                                        <AccordionTrigger>Este accesibil?</AccordionTrigger>
                                        <AccordionContent>
                                            Da. Acest serviciu este accesibil pentru oricine, avănd un plan gratuit, dar
                                            și unul premium.
                                        </AccordionContent>
                                    </AccordionItem>
                                    <AccordionItem value="item-2">
                                        <AccordionTrigger className={"text-left"}>Care e numărul max. de pagini ale
                                            cărtii pe care o incarcam?</AccordionTrigger>
                                        <AccordionContent>
                                            Modelul AI antrenat de noi nu are o limitare fizica de pagini, dar având în
                                            vedere limitele de stocare dar și de
                                            resurse, ca altfel și de timp, am limitat PDF-urile la 1000 de pagini. Asta
                                            ar trebui sa fie suficient pentru
                                            majoritatea cărțlor.
                                        </AccordionContent>
                                    </AccordionItem>
                                    <AccordionItem value="item-3">
                                        <AccordionTrigger>Cât durează procesarea cărții?</AccordionTrigger>
                                        <AccordionContent>
                                            Desigur, depinde de numărul de pagini, dar și de complexitatea cărții. În
                                            medie, procesarea unei
                                            pagini poate dura între 1 și 5 min, depinzând de hardware-ul pe care îl avem
                                            la dispotiție, dar
                                            și de planul ales.
                                        </AccordionContent>
                                    </AccordionItem>
                                    <AccordionItem value="item-4">
                                        <AccordionTrigger>Ce limbi suportă acest serviciu?</AccordionTrigger>
                                        <AccordionContent>
                                            În momentul de față, serviciul suportă doar majoritatea limbilor populare,
                                            cu până la 52 de limbi diverse.
                                        </AccordionContent>
                                    </AccordionItem>
                                </Accordion>

                            </div>
                        </Fade>
                    </div>
                </div>

            </div>
        </Fade>


    )
}
export default Home
