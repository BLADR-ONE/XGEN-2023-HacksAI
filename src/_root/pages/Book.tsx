import {Navigate, useSearchParams} from "react-router-dom";
import {useEffect, useState} from "react";
import axios from "axios";
import {Button} from "@/components/ui/button.tsx";

import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import {ArrowDown} from "lucide-react";
import {ID} from "appwrite";
import {storage} from "@/lib/appwrite";

const Book = () => {

    const [searchParams] = useSearchParams();

    const [book, setBook] = useState([]);

    const [recommendedBook, setRecommendedBook] = useState();

    const [rightWidget, setRightWidget] = useState();
    const [leftWidget, setLeftWidget] = useState();


    function fileUpload() {
        if(window === undefined) return;
        if(document === undefined) return;
        const uploader = document.getElementById("uploader");
        if(uploader === null) return;
        const promise = storage.createFile(
            '65602cded1ef5bfdacb8',
            ID.unique(),
            uploader!.files[0],
        );
        promise.then(function (response) {
            console.log(response); // Success
        }, function (error) {
            console.log(error); // Failure
        });
    }

    useEffect(() => {

        axios.post("http://localhost:3000/getBook", {
            "fileID": searchParams.get('ID')
        }).then(
            (response) => {
                const thisBook = response.data.message;
                if(book.length > 0) return;
                setBook(thisBook)
                console.log(thisBook)
            }
        )

        if (name !== "") axios.get(`https://sunny-vehicle-373406.uc.r.appspot.com/?q=${name}`).then(
            (response) => {
                const thisBook = response.data;
                if(recommendedBook !== undefined) return;
                setRecommendedBook(thisBook)
                console.log(thisBook)
            }
        )

        if(window === undefined) return;
        if(document === undefined) return;
        if(book.length === 0) return;
        var pages = document.getElementsByClassName('page');
        for(var i = 0; i < pages.length; i++)
        {
            var page = pages[i];
            if (i % 2 === 0)
            {
                page.style.zIndex = (pages.length - i);
            }
        }

        document.addEventListener('mousedown', function(){
            for(var i = 0; i < pages.length; i++)
            {
                //Or var page = pages[i];
                pages[i].pageNum = i + 1;
                pages[i].onclick=function()
                {
                    if (this.pageNum % 2 === 0)
                    {
                        //going behind
                        console.log(this.pageNum);
                        this.classList.remove('flipped');
                        this.previousElementSibling.classList.remove('flipped');
                    }
                    else
                    {
                        //going forward
                        if(this.pageNum > 5) axios.post("https://llama-480cad4d.irules.net/completion", {
                            "stream": true,
                            "n_predict": 400,
                            "temperature": 0.7,
                            "stop": [
                                "</s>",
                                "Llama:",
                                "User:"
                            ],
                            "repeat_last_n": 256,
                            "repeat_penalty": 1.18,
                            "top_k": 40,
                            "top_p": 0.5,
                            "min_p": 0.05,
                            "tfs_z": 1,
                            "typical_p": 1,
                            "presence_penalty": 0,
                            "frequency_penalty": 0,
                            "mirostat": 0,
                            "mirostat_tau": 5,
                            "mirostat_eta": 0.1,
                            "grammar": "",
                            "n_probs": 0,
                            "image_data": [],
                            "cache_prompt": true,
                            "slot_id": -1,
                            "prompt": `This is a conversation between User and Costache, a friendly chatbot. Costache is helpful, kind, honest, good at writing, and never fails to answer any requests immediately and with precision. Vorbesti numai in romana!\n\nUser: "${
                                book[this.pageNum - 1].content}" Sumarizeaza textul. \nLlama:`
                        }).then(
                            (response) => {

                                const contentFields = response.data.match(/"content":"([^"]*)"/g);
                                const contentValues = contentFields.map(field => {
                                    const match = field.match(/"content":"([^"]*)"/);
                                    return match ? match[1] : null;
                                });
                                setLeftWidget(contentValues);
                            })
                        if(this.pageNum > 5) axios.post("https://llama-480cad4d.irules.net/completion", {
                            "stream": true,
                            "n_predict": 400,
                            "temperature": 0.7,
                            "stop": [
                                "</s>",
                                "Llama:",
                                "User:"
                            ],
                            "repeat_last_n": 256,
                            "repeat_penalty": 1.18,
                            "top_k": 40,
                            "top_p": 0.5,
                            "min_p": 0.05,
                            "tfs_z": 1,
                            "typical_p": 1,
                            "presence_penalty": 0,
                            "frequency_penalty": 0,
                            "mirostat": 0,
                            "mirostat_tau": 5,
                            "mirostat_eta": 0.1,
                            "grammar": "",
                            "n_probs": 0,
                            "image_data": [],
                            "cache_prompt": true,
                            "slot_id": -1,
                            "prompt": `This is a conversation between User and Costache, a friendly chatbot. Costache is helpful, kind, honest, good at writing, and never fails to answer any requests immediately and with precision. Vorbesti numai in romana!\n\nUser: "${
                                book[this.pageNum].content}" Sumarizeaza textul. \nLlama:`
                        }).then(
                            (response) => {

                                const contentFields = response.data.match(/"content":"([^"]*)"/g);
                                const contentValues = contentFields.map(field => {
                                    const match = field.match(/"content":"([^"]*)"/);
                                    return match ? match[1] : null;
                                });
                                setRightWidget(contentValues);
                            })
                        this.classList.add('flipped');
                        this.nextElementSibling.classList.add('flipped');
                    }
                }
            }
        })

    }, [book.length]);

    const [name, setName] = useState('');

    if (searchParams.get('ID') === null ) {
        return <Navigate to={"/"} replace={true} />
    }

    // @ts-ignore
    storage.getFile('65602cded1ef5bfdacb8', searchParams.get('ID')).then(function (response) {
           setName(response.name);
    })

    return (
            <div className="w-full h-full flex items-center justify-center align-baseline overflow-hidden bg-dark-3">
                <Sheet>
                    <SheetTrigger className="fixed top-10 align-top text-black z-10">
                        <Button>
                            <ArrowDown /> Info <ArrowDown />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="top" className="bg-dark-1">
                        <SheetHeader className="py-5">
                            <SheetTitle>You are reading: {name}</SheetTitle>
                            <div className="h-1 w-full bg-dark-4"></div>
                        </SheetHeader>
                        <div className="right-0 flex w-full px-10 justify-between">
                            <div>
                            <h2 className="text-lg font-bold">Recommended book: {recommendedBook && recommendedBook.bookMeta.title}, by {recommendedBook && recommendedBook.bookMeta.authors}</h2>
                                <p>
                                    {recommendedBook && recommendedBook.text}
                                </p>
                            </div>
                            <img src={recommendedBook && recommendedBook.bookMeta.image} className="w-1/4 p-5"></img>
                        </div>
                    </SheetContent>
                </Sheet>
                <div className="h-full w-full"><div className="h-[50%] w-full"></div>
                    <div className="h-[50%] w-full p-10">
                        <div className="h-full w-full overflow-y-scroll border-2 border-gray-300 rounded-xl bg-dark-4 p-7  ">
                            <p className="text-white text-[17px]">{leftWidget}</p>
                        </div>
                    </div>
                </div>
                <div className="book w-[60%] flex items-center justify-center bottom-0">
                    <div className="book mt-12">
                        <div id="pages" className="pages">
                            {book && book.map((page) => {
                               return <div className="page">{page.content}</div>
                            })}
                            <div className="page"></div>
                            <div className="page"></div>
                        </div>
                    </div>
                </div>
                <div className="h-full w-full">
                    <div className="h-[50%] w-full p-10">
                        <div className="h-full w-full overflow-y-scroll border-2 border-gray-300 rounded-xl bg-dark-4 p-7  ">
                            <p className="text-white text-[17px]">{rightWidget}</p>
                        </div>
                    </div>
                    <div className="h-[50%] w-full"></div></div>
            </div>

    )
}
export default Book
