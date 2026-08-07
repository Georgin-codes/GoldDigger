import {EventEmitter} from 'node:events'
import {sendPdf} from './sendPdf.js'

export const eventEmitter = new EventEmitter()

// eventEmitter.on('send-pdf', sendPdf)
console.log("events.js loaded")

eventEmitter.on("send-pdf", (data) => {
    console.log("Listener fired")
    sendPdf(data)
})

