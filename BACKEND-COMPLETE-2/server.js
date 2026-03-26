// this file is  used for starting server

const app = require("./src/app");
const connetDB = require("./src/db/db");

connetDB();

app.listen(3000,()=>{
    console.log("server is running on port 3000");
    
})



