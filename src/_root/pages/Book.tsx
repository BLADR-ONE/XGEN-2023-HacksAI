import {Navigate, useSearchParams} from "react-router-dom";
import {useEffect, useState} from "react";
import axios from "axios";
import { Document, Page } from 'react-pdf'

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
        <div className="book flex items-center justify-center w-full">
            <nav>
                <button onClick={goToPrevPage}>Prev</button>
                <button onClick={goToNextPage}>Next</button>
                <p>
                    Page {pageNumber} of {numPages}
                </p>
            </nav>

            <Document
                file="/public/assets/book.pdf"
                onLoadSuccess={onDocumentLoadSuccess}
            >
                <Page pageNumber={pageNumber} />
            </Document>
            <div className="book">
                <div id="pages" className="pages">
                    <div className="page"><p>Open Me</p></div>
                    {book && book.map((page) => {
                       return <div className="page">{page.content}</div>
                    })}
                    <div className="page"></div>
                    <div className="page"></div>
                </div>
            </div>
        </div>
    )
}
export default Book
