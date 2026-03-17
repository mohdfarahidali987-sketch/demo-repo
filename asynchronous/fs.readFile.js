  const fs=require("fs");
    fs.readFile("data.txt","utf-8",function(err,data){
    console.log( data);
})
console.log("i am from up");