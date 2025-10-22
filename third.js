/*Method 1
let h2 = document.querySelector("h2");
console.dir(h2.innerText);
h2.innerText = h2.innerText + "from Apna College students";

let divs = document.querySelectorAll(".box");
let idx = 1;
for(div of divs){
    div.innerText = `new unique value${idx}`;
    idx++;
}*/

//Method 2
/*let div = document.querySelector("div");
console.log(div);

let id = div.getAttribute("id");
console.log(id);

let name = div.getAttributeNames("name");
console.log(name);*/

/*let para = document.querySelector("p");
console.log(para.getAttribute("class"));*/

/*let para = document.querySelector("p");
console.log(para.setAttribute("class" , "newClass"));*/

/*let div = document.querySelector("div");

div.style.backgroundColor ="purple";

div.innerText = "Hello!";
div.style.fontSize = "30px";*/

/*let newBtn = document.createElement("button");
newBtn.innerText = "click me!";
console.log(newBtn);

let p = document.querySelector("p");
p.after(newBtn);*/

/*let newHeading = document.createElement("h1");
newHeading.innerHTML = "<i>Hi, I am new!</i>";

document.querySelector("body").prepend(newHeading);
let para = document.querySelector("p");
para.remove();*/

//Practice question
let newBtn = document.createElement("button");
newBtn.innerText = "click me!";

newBtn.style.color = "white";
newBtn.style.backgroundColor = "red";

document.querySelector("body").prepend(newBtn);

let para = document.querySelector("p");