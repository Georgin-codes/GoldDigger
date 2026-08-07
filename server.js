import http from "node:http"
import {serveStatic} from './utils/serveStatic.js'
import {getGoldPrice} from './utils/getGoldPrice.js'
import {sendResponse} from './utils/sendResponse.js'
// import {eventEmitter} from './utils/events.js'
import sanitizeHtml from 'sanitize-html'

const PORT=8000
const __dirname = import.meta.dirname

let currentPrice
setInterval(function(){
    currentPrice = getGoldPrice()
}, 2000)

const server = http.createServer(async (req, res)=>{
    console.log(req.url)
    if(!req.url.startsWith('/currentprice/live')){
        serveStatic(req, res, __dirname)
    }
    else if(req.url.startsWith('/currentprice/live') && req.method==="GET"){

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
    else if(req.url.startsWith('/currentprice/live') && req.method==="POST"){
        let body = ''
        for await (const chunk of req) {
            body += chunk
        }

        try{
            const purchaseData = JSON.parse(body)
            // const sanitizedData = sanitizeHtml(purchaseData)
            //confirming we got the data
            // eventEmitter.emit('show-dialogue', purchaseData)
            sendResponse(res, 201, "application/json", JSON.stringify(purchaseData))
        }
        catch(err){
            console.error(err)
            sendResponse(res, 400, "application/json", JSON.stringify({Error : "Data didnt parsed, Invalid JSON"}))
        }

   
        
        
    }

})

server.listen(PORT, ()=>{
    console.log(`Listening to PORT: ${PORT}`)
})