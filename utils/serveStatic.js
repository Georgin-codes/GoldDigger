import {sendResponse} from './sendResponse.js'
import fs from "node:fs/promises"
import path from 'node:path'
import {findExt} from './findExt.js'

export async function serveStatic(req, res, __dirname){

    const pathToPublic = path.join(__dirname,'public')
    const fileName = req.url==='/'? 'index.html':req.url
    const filePath = path.join(pathToPublic, fileName)

    try{
        const ext = path.extname(filePath)
        const contentType = findExt(ext)
        const content = await fs.readFile(filePath)
        sendResponse(res, 200, contentType, content)
    }
    catch(err){
        if(err.code==='ENOENT'){
            const filePath = path.join(pathToPublic, '404.html')
            const content = await fs.readFile(filePath)
            sendResponse(res, 404, "text/html", content)
            return
        }
        else{
            throw Error(err)
        }
        
    }
   


}