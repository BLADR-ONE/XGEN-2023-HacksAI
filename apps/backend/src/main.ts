import express from 'express';

import {PDFExtract, PDFExtractOptions} from 'pdf.js-extract';

const pdfExtract = new PDFExtract();
const options: PDFExtractOptions = {}; /* see below */

const bookData = [];

pdfExtract.extract('./apps/backend/src/assets/01_-_Zbor_intrerupt_-_ver_finala.pdf', options)
  .then(data => {
    data.pages.forEach(page => {
      let string = "";

      page.content.forEach(element => {
        string += element.str + " ";
      });

      bookData.push({
        page: page.pageInfo.num,
        content: string
      });
    })


  })
  .catch(err => console.log(err));

const host = process.env.HOST ?? 'localhost';
const port = process.env.PORT ? Number(process.env.PORT) : 3000;

const app = express();

app.get('/', (req, res) => {
  res.send({message: bookData});
});

app.listen(port, host, () => {
  console.log(`[ ready ] http://${host}:${port}`);
});
