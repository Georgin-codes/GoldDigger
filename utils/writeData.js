import fs from "node:fs/promises"
import path from 'node:path'

export async function writeData(data){
    const purchaseDetails = {}
    const timeOfPurchase = new Date().toLocaleString()
    purchaseDetails["Time of Purchase"] = timeOfPurchase
    purchaseDetails["Gold Price ($)"] = data.goldPrice
    purchaseDetails["Amount Invested ($)"] = data.Amount
    purchaseDetails["Purchased Gold Weight (oz)"] = data.Weight

    try{
        const filePath = path.join('Data', 'data.json')
        const writtenData = await fs.writeFile(filePath, JSON.stringify(purchaseDetails, null, 2), 'utf8')
        return  purchaseDetails
    }
    catch(err){
        console.error(`Error : ${err}`)
    }
    

}