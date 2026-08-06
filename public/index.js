


const eventSource = new EventSource('/currentprice/live')
const priceDisplay = document.getElementById("price-display")
const button = document.getElementById("invest-btn")
const userInput = document.getElementById("investment-amount") 
// const eventEmitter = new EventEmitter()



eventSource.onmessage = (event)=>{
    const data = JSON.parse(event.data)
    const currentPrice = data.price.toFixed(2)
    priceDisplay.textContent = currentPrice
    
}

eventSource.onerror = ()=>{
    console.log("connection failed")
}


button.addEventListener("click", function(e){
   fetch('/currentprice/live')
   .then(res=>res.json())
   .then(data=>console.log(data))
})