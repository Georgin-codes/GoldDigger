import http from "node:http"
import {serveStatic} from './utils/serveStatic.js'
import {getGoldPrice} from './utils/getGoldPrice.js'
import {EventEmitter} from 'node:events'
import {sendResponse} from './utils/sendResponse.js'

const PORT=8000
const __dirname = import.meta.dirname

let currentPrice
setInterval(function(){
    currentPrice = getGoldPrice()
}, 2000)

const server = http.createServer((req, res)=>{
    console.log(req.url)
    if(!req.url.startsWith('/currentprice/live')){
        serveStatic(req, res, __dirname)
    }
    else if(req.url.startsWith('/currentprice/live')){

        if(req.headers.accept ==='text/event-stream'){
            res.statusCode = 200
            res.setHeader("Content-Type","text/event-stream")
            res.setHeader("Cache-Control","no-cache")
            res.setHeader("Connection","keep-alive")

            setInterval(function(){
                res.write(`data: ${JSON.stringify({data:"current price", price:currentPrice})}\n\n`)
            }, 2000)

        }
        else{
            const content = JSON.stringify(currentPrice)
            sendResponse(res, 200, "aplication/json", content)
        }
      
       
    }

})

server.listen(PORT, ()=>{
    console.log(`Listening to PORT: ${PORT}`)
})