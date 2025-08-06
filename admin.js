import {kafka} from "./client.js"

const connectionAndSetup = async() => {
    try {
        const admin = kafka.admin();
        console.log("Connecting kafka.....");
        await admin.connect();
        console.log("Kafka connection successfull\n");

        console.log("Creating Topicss....");
        
        await admin.createTopics({
            topics : [{
                topic : "rider-updates",
                numPartitions : 2,
            }]
        })
        console.log("Topic created.....");

        console.log("Admnin disconnecting....");
        await admin.disconnect();
        console.log("Admin disconnected")
        
    } catch (error) {
        console.log("Error while connecting kafka");
    }
}

connectionAndSetup();