import http from "node:http";

const PORT = 3000;

//Our database for now is just an array of expenses. In future we will use a database like MongoDB or MySQL.
const expenses = [
    { id: 1, title: "Pizza", amount  : 450},
    {id:2,title:"Metro card",amount: 200},
];

//this function will be used to send the response to the client.
//It takes in the response object, status code, and data to be sent as parameters.

//createServer(fn) creates a HTTP server,calls fn for every request 
const server = http.createServer((req,res)=>{
    console.log(`${req.method} ${req.url}`);

    //route 1: health check route to check if the server is running or not.
    if(req.method =="GET" && req.url === "/"){
        res.writeHead(200,{"Content-Type": "application/json"});
        res.end(JSON.stringify({message: "Expense Tracker API is running"}));
        return;
    }
    //if(method && url) - ROUTING ,Express does this for us 
    if(req.method === "GET" && req.url === "/expenses"){
        //writeHead(statusCode,headers) - sets the status code and headers for the response.
        res.writeHead(200,{"Content-Type" : "application/json"});
        //JSON.stringify() - SERIALIZATION - converts a JavaScript object or value to a JSON string.
        //res.end() - sends the body and finishes the response
        res.end(JSON.stringify(expenses));
        //stop the function so we don't try to respond twice.
        return;
    }

    //aplication/json is the content type for the request body.
    //It tells the server that the request body is in JSON format.
    res.writeHead(404, {"content-type": "application/json"});
    res.end(JSON.stringify({error: `Cannot ${req.method} ${req.url}`}))
});

//starts listeing on PORT (3000 HERE)
server.listen(PORT, ()=>{
    console.log(`Server listening on http://localhost:${PORT}`);
});