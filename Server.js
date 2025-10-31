//create a server
const http = require("http");
http.createServer((req,resp)=>{
  resp.write("this is server site rendering")
resp.end("hello world")

}).listen(9000)
