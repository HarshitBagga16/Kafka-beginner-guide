import { kafka } from "./client.js";

export const kafkaConnection = async() => {
    try {
        const consumer = kafka.consumer({groupId : "user-1"});
        await consumer.connect();

        await consumer.subscribe({topics : ["rider-updates"] , fromBeginning:true})

        await consumer.run({
            eachMessage : async ({
                topic,
                partition,
                message,
                heartbeat,
                pause,
            }) => {
                console.log(`[${topic}]:PART:${partition}` , message.value.toString());
            }
        });
        // await consumer.disconnect();
    } catch (error) {
        console.log("error in consumer code");
        
    }
}
kafkaConnection();