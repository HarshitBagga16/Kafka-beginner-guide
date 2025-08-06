import { kafka } from "./client.js";

export const producerConnection = async() =>{
    try {
        const producer = kafka.producer();
        console.log("Connecting producer ...");
        await producer.connect();
        console.log("Producer Connected");
        
        await producer.send({
            topic : "rider-updates",
            messages : [
                {
                    partition:0,
                    key : 'location-update' , value : JSON.stringify({name : 'Harshit Bagga' , location : "Panipat"})
                }
            ]
        })
        console.log("Disconnecting producer");
        await producer.disconnect()
        console.log("Producer Disconnected");
    } catch (error) {
        console.log("Error while connecting Producer");
    }
}

producerConnection();