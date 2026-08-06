
import {getWeight} from './getWeight.js'


const eventSource = new EventSource('/currentprice/live')
const priceDisplay = document.getElementById("price-display")
const button = document.getElementById("invest-btn")
const userInput = document.getElementById("investment-amount") 
// const eventEmitter = new EventEmitter()



eventSource.onmessage = (event)=>{
    const data = JSON.parse(event.data)
    const currentPrice = data.price
    priceDisplay.textContent = currentPrice
    
}

eventSource.onerror = ()=>{
    console.log("connection failed")
}


button.addEventListener("click", async function(event){
    event.preventDefault
    try{
        const res = await fetch('/currentprice/live')

        // console.log(res.status)
        // console.log(res.ok)

        const data = await res.json()

        const investedAmount = userInput.value
        
        if(investedAmount>0){
            console.log(`Invested Amount: ${investedAmount}`)
            const currentGoldPrice = data
            const weight = getWeight(currentGoldPrice, investedAmount)
            console.log(`weight:${weight} oz`)
            try{
                const response = await fetch('/currentprice/live', {
                    method:"POST",
                    headers:{"Content-Type":"application/json"},
                    body:JSON.stringify({goldPrice:currentGoldPrice, Amount:investedAmount})
                })
                const data = await response.json()
                console.log(data)

            }
            catch(err){
                console.error(err)
            }
        }
        else{
            console.log("Enter a valid amount")
        }


   
    }
    catch(err){
        console.error(err)
    }


  
})