
import {getWeight} from './getWeight.js'


const eventSource = new EventSource('/currentprice/live')
const priceDisplay = document.getElementById("price-display")
const button = document.getElementById("invest-btn")
const userInput = document.getElementById("investment-amount") 
const summary = document.getElementById('summary')
const dialogue = document.getElementById('outputs')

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

        const investedAmount = Number(userInput.value)

        // console.log(`invested amount:${investedAmount}, type: ${typeof(investedAmount)}`)
        
        if(investedAmount>0){
            console.log(`Invested Amount: ${investedAmount}`)
            const currentGoldPrice = data
            const weight = getWeight(currentGoldPrice, investedAmount)
            console.log(`weight:${weight} oz`)
            try{
                const response = await fetch('/currentprice/live', {
                    method:"POST",
                    headers:{"Content-Type":"application/json"},
                    body:JSON.stringify({goldPrice:currentGoldPrice, Amount:investedAmount, Weight:weight})
                })
                if(response.ok){
                    let string = `<h2>Summary</h2>
                                <p id="investment-summary">You just bought ${weight} ounces (oz) for $${investedAmount}. \n You will receive documentation shortly.</p>
                                `
                    summary.innerHTML = string
                   
                    dialogue.classList.add('display')
                    const data = await response.json()
                    console.log(data)
                }
               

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

 const closeBtn = document.getElementById('close-btn')
 closeBtn.addEventListener("click", function(){
      dialogue.classList.remove('display')

})