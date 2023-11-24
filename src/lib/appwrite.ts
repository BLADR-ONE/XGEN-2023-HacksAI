import { Client, Storage } from 'appwrite';

const client = new Client();

client
    .setEndpoint('https://cloud.appwrite.io/v1')
    .setProject('655fde623a57d38be3ea');

const storage = new Storage(client);

export {storage}