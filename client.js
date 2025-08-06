import {Kafka} from "kafkajs"

export const kafka = new Kafka({
    brokers : ['192.168.1.74:9092'],
    clientId : "bagga"
})