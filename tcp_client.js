// it will do the same thing which I have done with telnet.

const net = require('net');

const host = "127.0.0.1";
const port = 3000;

const client = net.createConnection(port, host, () => {
})
client.setEncoding('utf8');
client.on('data',(data)=> {
    client.write(`Shaun`);
    console.log(data);
})

client.on("error",(error) => {
    console.log(`ERROR: ${error.message}`);
})

client.on("close",() => {
    console.log("connection closed");
})