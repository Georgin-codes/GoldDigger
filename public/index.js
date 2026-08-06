
const eventSource = new EventSource('/currentprice/live')
const priceDisplay = document.getElementById("price-display")



eventSource.onmessage = (event)=>{
    const data = JSON.parse(event.data)
    const currentPrice = data.price
    priceDisplay.textContent = currentPrice.toFixed(2)
}

eventSource.onerror = ()=>{
    console.log("connection failed")
}