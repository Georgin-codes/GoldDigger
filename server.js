import http from "node:http"
import {serveStatic} from './utils/serveStatic.js'
import {getGoldPrice} from './utils/getGoldPrice.js'

const PORT=8000
const __dirname = import.meta.dirname

const server = http.createServer((req, res)=>{
    console.log(req.url)
    if(!req.url.startsWith('/currentprice/live')){
        serveStatic(req, res, __dirname)
    }
    
    else if(req.url.startsWith('/currentprice/live')){
        res.statusCode = 200
        res.setHeader("Content-Type","text/event-stream")
        res.setHeader("Cache-Control","no-cache")
        res.setHeader("Connection","keep-alive")
        setInterval(function(){
            let currentPrice = getGoldPrice()
            // console.log("Sending price:", currentPrice)
            res.write(`data: ${JSON.stringify({data:"current price", price:currentPrice})}\n\n`)
           
        }, 2000)
    }
  

   


})

server.listen(PORT, ()=>{
    console.log(`Listening to PORT: ${PORT}`)
})