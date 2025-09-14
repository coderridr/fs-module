const fs = require('fs')
fs.readFile("file1.txt", "utf-8", (err , data1)=>{
    if(err){
        console.log("error while read the file1:", err);

    }
fs.readFile("file2.txt", "utf-8", (err, data2)=>{
    if(err){
        console.log("error while read the file2:", err);
    }

fs.writeFile("merged.txt", data1 + "\n"+ data2 +"\nhello world you see the node.js is a backend language and it is an open source js runtime that executes the js code outside the web browser.",(err)=>{
    if(err){
            console.log("error while merge content :", err);
        } else {
            console.log("merged content + extra Content written successfully");

        }
});  
});
});




    