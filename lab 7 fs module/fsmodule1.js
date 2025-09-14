const fs = require('fs');

fs.writeFile("source.txt", "welcome rudra singh! this is a fs module you here to learn about fs module in node js.", ()=>{
    console.log("file written successfully");
});
fs.readFile("source.txt", "utf-8", (err, data)=>{
    if(err){
        console.log("error while read the file:", err);
    }else{
        console.log("file was found");
    }
});

fs.copyFile("source.txt", "destination.txt", (err)=>{
    if(err){
        console.log("error while copying the data:", err);
    } else{
        console.log("file copied successfully");
    }
 });

 fs.readFile("destination.txt", "utf-8", (err, data)=>{
    if(err){
        console.log("file not found");
    }else{
        console.log("file was found :", data);
    }
 });







