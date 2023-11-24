import {Navigate, useSearchParams} from "react-router-dom";
import {useEffect, useState} from "react";
import axios from "axios";
import { Document, Page } from 'react-pdf'
import {Button} from "@/components/ui/button.tsx";

const Book = () => {

    const [searchParams] = useSearchParams();

    const [book, setBook] = useState([]);

    useEffect(() => {

        axios.get("http://localhost:3000/", {
            //no cors
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        }).then(
            (response) => {
                const thisBook = response.data.message;
                if(book.length > 0) return;
                setBook(thisBook)
                console.log(thisBook)
            }
        )

        if(window === undefined) return;
        if(document === undefined) return;
        // if(book.length === 0) return;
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
                        this.classList.remove('flipped');
                        this.previousElementSibling.classList.remove('flipped');
                    }
                    else
                    {
                        this.classList.add('flipped');
                        this.nextElementSibling.classList.add('flipped');
                    }
                }
            }
        })

    }, [book.length]);

    const [numPages, setNumPages] = useState(null);
    const [pageNumber, setPageNumber] = useState(1);

    const onDocumentLoadSuccess = ({ numPages }) => {
        setNumPages(numPages);
    };

    const goToPrevPage = () =>
        setPageNumber(pageNumber - 1 <= 1 ? 1 : pageNumber - 1);

    const goToNextPage = () =>
        setPageNumber(
            pageNumber + 1 >= numPages ? numPages : pageNumber + 1,
        );

    if (searchParams.get('ID') !== null ) {
        return <Navigate to={"/"} replace={true} />
    }

    return (
            <div class className="w-full h-full flex items-center justify-center align-baseline overflow-hidden bg-dark-3">
                <div className="h-full w-full"><div className="h-[50%] w-full"></div>
                    <div className="h-[50%] w-full p-10">
                        <div className="h-full w-full overflow-y-scroll border-2 border-gray-300 rounded-xl bg-dark-4 p-7  ">
                            <p className="text-white text-[17px]">Lorem ipsum dolor sit amet.</p>
                        </div>
                    </div>
                </div>
                <div className="book w-[60%] flex items-center justify-center bottom-0">
                    <div className="book mt-12">
                        <div id="pages" className="pages">
                            <div className="page"><p>Open Me</p></div>
                            {/*{book && book.map((page) => {*/}
                            {/*   return <div className="page">{page.content}</div>*/}
                            {/*})}*/}
                            <div className="page"></div>
                            <div className="page"></div>
                            <div className="page"></div>
                            <div className="page"></div>
                            <div className="page"></div>
                            <div className="page"></div>
                        </div>
                    </div>
                </div>
                <div className="h-full w-full">
                    <div className="h-[50%] w-full p-10">
                        <div className="h-full w-full overflow-y-scroll border-2 border-gray-300 rounded-xl bg-dark-4 p-7  ">
                            <p className="text-white text-[17px]">Lorem ipsum dolor sit amet.</p>
                        </div>
                    </div>
                    <div className="h-[50%] w-full"></div></div>
                <Button className=" absolute top-20 align-top text-black"></Button>
            </div>

    )
}
export default Book
