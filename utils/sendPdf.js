
import PDFDocument from 'pdfkit'
import fs from 'node:fs'

export function sendPdf(data){
    //  console.log("Generating PDF", new Date())
    const fileName = `purchase-${Date.now()}.pdf`
   
    const doc = new PDFDocument()
    try{
        doc.pipe(fs.createWriteStream(fileName))
        doc.fontSize(27)
        doc.text("Purchase Details",200,100)
        doc.fontSize(12)
        doc.text(`Time of Purchase : ${data["Time of Purchase"]}`,100,150)
        doc.fontSize(12)
        doc.text(`Gold Price : ${data["Gold Price ($)"]} $`,100,175)
        doc.fontSize(12)
        doc.text(`Amount Invested : ${data["Amount Invested ($)"]} $`,100,200)
        doc.fontSize(12)
        doc.text(`Purchased Gold Weight : ${data["Purchased Gold Weight (oz)"]} oz`,100,225)
        // doc.text(JSON.stringify(data),100,150)
        doc.end()
    }
    catch(err){
        console.error(`PDF not generated, Error: ${err}`)
    }
   
}

// {"Time of Purchase":"8/7/2026, 
// 12:36:30 PM","Gold Price 
// ($)":4319.7,"Amount Invested 
// ($)":62362,"Purchased Gold Weight 
// (oz)":14.44}