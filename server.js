/*
steps
1. require http
2. create server variable and writehead  , respond end , 
3. declare port, 8080
4. host : local host (optional)
5. server listen
*/

const http = require('http');
const getData = require("./serverData/data");
// console.log(getData);
const server = http.createServer((req, res) => {

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.url === '/') {
        res.writeHead(200, { "content-type": "text/plain" })
        res.end("hello web")
    }
    else if (req.url === "/about") {
        res.writeHead(200, { "content-type": "text/plain" })
        res.end("i am about your code is running successfully")
    }
    else if (req.url == "/users") {
        // getData()
        // .then(data=>{
        //     res.writeHead(200,{"content-type":"application/json"})
        //     res.end(data)
        // })
        // .catch(err=>{
        //     res.writeHead(500,{"content-type":"application/json"})
        //     res.end(JSON(error="failed to load data"))
        // })
        //     res.writeHead(200, {"content-type":"application/json"})
        //     let data = getData();
        //     res.end(JSON.stringify(data))
        // }
        getData()
            .then(data => {
                res.writeHead(200, { "content-type": "application/json" });
                res.end(JSON.stringify(data));
            })
            .catch(err => {
                res.writeHead(500, { "content-type": "application/json" });
                res.end(JSON.stringify({ error: "failed to load data" }));
            });
    }
});

const port = 8080;
const host = 'localhost';
server.listen(port, host, () => {
    console.log(`server is running at port ${port}`);
})