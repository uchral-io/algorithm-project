const prompt = require("prompt-sync")();

var d = Number(prompt("utga 1: "));
var e = Number(prompt("utga 2: "));

var dd = nemehUildel(d, e);

console.log("hariu: " + dd)


function nemehUildel(a, b){
    c = a + b
    return c;
}

