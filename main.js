import express from 'express';
import cors from 'cors';

import {PDFExtract} from 'pdf.js-extract';
import multer from "multer";
import * as fs from "fs";
import * as https from "https";

import sdk from "node-appwrite";

const client = new sdk.Client();

const storage = new sdk.Storage(client);

client
    .setEndpoint('https://cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('655fde623a57d38be3ea') // Your project ID
    .setKey('59c9eab535e06d1f879f6062fbc86d3467a4e32dc28b8b1e641b3d5a0862de4e7a12f98f4b70c2f0a2786f33c59ece0ae8562ee31bf5a6298587df6e40f1c29bcba96cddd48b39f6d45002e63d733fd7486bfe31583ffde3140d94d815065a718173c8fc9d90eacc8a2cf6ca06952a9b9787e4f7220d1e03f47c8092a872e2d0') // Your secret API key
;

const pdfExtract = new PDFExtract();
const options = {
    normalizeWhitespace: true,
    disableCombineTextItems: false,
}; /* see below */

const host = process.env.HOST ?? 'localhost';
const port = process.env.PORT ? Number(process.env.PORT) : 3000;

const app = express();

app.use(cors());
app.use(express.json());

app.post('/getBook', (req, res) => {
    const bookData = [];

    const {fileID} = req.body;
    console.log(fileID);

            const file = fs.createWriteStream("./uploads/book.pdf");
            const request = https.get(`https://cloud.appwrite.io/v1/storage/buckets/65602cded1ef5bfdacb8/files/${fileID}/view?project=655fde623a57d38be3ea`, function (response) {
                response.pipe(file);

                // after download completed close filestream
                file.on("finish", () => {
                    file.close();
                    console.log("Download Completed");
                    pdfExtract.extract("./uploads/book.pdf", options)
                        .then(data => {
                            data.pages.forEach(page => {
                                let string = "";

                                page.content.forEach(element => {
                                    string += element.str + "";
                                });

                                bookData.push({
                                    page: page.pageInfo.num,
                                    content: string
                                });
                            })
                        }).then(() => {
                        res.send({message: bookData});
                    })

                        .catch(err => console.log(err));
                });
            });
})

app.get('/', (_req, res) => {
    res.send({message: "Hello World!"});
});

app.listen(port, host, () => {
    console.log(`[ ready ] http://${host}:${port}`);
});
