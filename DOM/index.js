const ul = document.querySelector("ul");

const li = document.createElement("li");

// 1) log li, manipulate one or more props to give our new element some content
//console.log(li)
li.id = "later-item";
li.textContent = "soccer";

// 2) add it to the dom using appendChild method on ul

ul.appendChild(li);

//other method to target element

const firstEl = document.getElementById("first-item");

// console.log(firstEl)

// 3) try to grab the second li element
const lis = document.querySelectorAll("li");
// console.log(lis)

// 4) log the second li element
const secondLi = lis[1];
console.log("second el = ", secondLi);

//5) I want to log all of the grabbed li elements inside one fuction
function displayElements() {
  console.log("DisplayElements firing...");

  for (let i = 0; i < lis.length; i++) {
    console.log(`${i + 1}-th item is ; `);
    console.log(lis[i]);
  }
}

displayElements();

// ex - check for another method on the document global object
console.log(document.getElementsByTagName("li"));

// querySelector
console.log(document.querySelector("li"));

// name
console.log(document.getElementsByName("a-name"));

//

console.log(document.querySelector('li[name="a-name"]'));

console.log(document.querySelector("li.css-class"));

console.log(document.querySelector("li#element"));

console.log(document.querySelector("li:nth-child(5)"));

// EX - generate generic node elements

// 1) write a new function, arguments :
// - el : the type of node we want to create
// - content : content of the node
// - anchor : the parent of the created element

// we want to create generic node elements and insert them inside our tree elements

function genericNode(el, content, anchor) {
  const element = document.createElement(el);
  element.textContent = content;
  anchor.appendChild(element);
}

genericNode("li", "hello", ul);
genericNode("li", "element 2", ul);
genericNode("li", "node", ul);
genericNode("span", "node", document.body);

// lets design a little bit our elements
console.clear();
console.log(ul.classlist);

console.log(ul.style);

ul.style.color = "red";

console.log(ul.style);

ul.style.backgroundColor = "black";

ul.style.three;

/* create a function : depending of the number of li elements, we want to
apply either the two class or the three class.*/

//if there is tho elements ==> we use the two class
//if there is more than 2 elements ==> we use the three class

function classPicker(two, three) {
  if (ul.children.length > 2) {
    ul.querySelector("three");
  } else {
    ul.querySelector("two");
  }
}

classPicker(ul);
