// user events

// user event = something happened on the page

// 1st step : grab an element to respond to an user event
const btn = document.querySelector("button");
// remote the paragraph no guest yet
const pNoGuest = document.querySelector("#no__guest__message");

// 2nd step : attach an event listener to this element
btn.addEventListener("click", function () {
  // alert('Pop up coming from the callback function')

  // at click, remove the ul element
  const ul = document.querySelector("ul");
  // ul.remove()
});

// deal with formulas

// input : a basic interaction

// 1) grab the input html element

const input = document.querySelector("input");

// 2 ) attach an event listener

let firstName = null;

const onInputChange = function onInputChange(event) {
  // we can check for the details of an event using the first parameter
  // console.log('input event fired')

  // console.log(event) // a lot of properties : the target one is the most relevant here

  // console.dir(event.target) // the target property points to the element that triggered the event
  if (event.target.value.length < 4) {
    // input.value
    btn.disabled = true;
    return;
  }

  firstName = event.target.value;

  btn.disabled = false;

  // console.log('firstName grabbed from the input is : ', firstName)

  // console.log(guests)

  // const varInsideAChildScope = null
};

// console.log(varInsideAChildScope)

input.addEventListener("input", onInputChange);

// Ex : we want to add some guests to a guest list and make them appear inside the browser

// When we added the guest, we want the input to be clear of any letters

// Enable the button 'Add guest' when the guest's name is at least 4 characters

guests = [];
const ulGuests = document.querySelector("ul#guests");

// regular function
function registerDeleteEvent(firstName) {
  const deleteGuestBtn = document.querySelector(`#delete__guest__${firstName}`);

  // using arrow function as a second parameter
  deleteGuestBtn.addEventListener("click", (event) => {
    console.log("event = ", event);
    console.log("Delete button clicked");

    const target = event.target;

    // remote the li parent of this target btn
    const parentDeleteGuestBtn = target.parentElement;

    parentDeleteGuestBtn.remove();

    // show again the no guest text
    if (ulGuests.childElementCount === 0) pNoGuest.style.display = "block";

    // remove the guest from the guests array

    // arrow function
    guests = guests.filter((guest) => {
      if (guest !== firstName) {
        return true;
      }
      return false;
    });

    localStorage.setItem("guests", JSON.stringify(guests));

    console.log(updatedGuests);
  });
}

btn.addEventListener("click", function () {
  console.log("Add a guest");

  // add a guest inside my guests array

  console.log(firstName);

  guests.push(firstName);

  localStorage.setItem("guests", JSON.stringify(guests));
  const storedGuests = localStorage.getItem("guests");
  console.log("storedGuests = ", JSON.parse(storedGuests));

  // add the guests array inside the DOM

  const li = document.createElement("li");
  //  li.textContent = firstName';

  // ex : when click on the X button, the guest is no more invited
  li.innerHTML = `<strong>${firstName}</strong> <button id="delete__guest__${firstName}">X</button>`;
  ulGuests.append(li);

  registerDeleteEvent(firstName);

  // clear selection
  input.value = "";

  // focus on the input to type again a guest
  input.focus();

  // disable the button again
  btn.disabled = true;

  //   pNoGuest.remove(); // we can do better

  pNoGuest.style.display = "none";
});

// bad option
const deleteGuestBtn = document.querySelector("#delete__guest");
console.log(deleteGuestBtn);

// a reminder about scope

// scope = how far can I acess from my variables

// the children can access the parent but not the contrary

// Ex - When no guests is invited, we show a text "No guests yet"

// Ex - check the mdn documentation of localStorage

// - 1/ when we delete a guest, the localStorage should be updated

// - 2/ when we reload the page, we should get the guests from localStorage and display them in the DOM

window.addEventListener("DOMContentLoaded", () => {
  const savedGuests = JSON.parse(localStorage.getItem("guests")) || [];

  guests = savedGuests;

  if (guests.length > 0) {
    pNoGuest.style.display = "none";
  }

  guests.forEach((firstName) => {
    const li = document.createElement("li");
    li.innerHTML = `${firstName} <button id="delete__guest__${firstName}">X</button>`;
    ulGuests.append(li);

    registerDeleteEvent(firstName);
  });
});

input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    btn.click();
  }
});

const delAllBtn = document.getElementById("delete");

delAllBtn.addEventListener("click", function () {
  localStorage.removeItem("guests");
  window.location.reload();
});
