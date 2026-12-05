let divison = document.createElement("div")
let body = document.getElementsByTagName("body")
console.log(divison, body[0], body) 
body[0].prepend(divison)
divison.innerHTML = "<p>hello world</p>"
