// Get all elements with class btn inside navBar
const navLinks = document.querySelectorAll(".navBar .btn");

// Get current page filename
const currentPage = window.location.pathname.split("/").pop();

//Loops through each navigation link
navLinks.forEach(link => {
  //get the href of the link
  const linkPage = link.getAttribute("href");
  //check if the href is the same as the curren page
  if (linkPage == currentPage) {
    //add active to current link
    link.classList.add("active");
  }
});


// Select all articles inside the container
const articles = document.querySelectorAll(".articleContainer article");

// Check if the number of articles is odd
if (articles.length % 2 !== 0) {
    // get the last article on page
    const lastArticle = articles[articles.length - 1];
    //make last article take up two grid spaces
    lastArticle.style.gridColumn = "1 / -1";
}

//create variables to store name and email
let name;
let email;

//this function is called when the submit button is pressed on the contact page
function submitFunction(){
  //get input name and save it
  name = document.getElementById("name").value;
  //get input email and save it
  email = document.getElementById("email").value;
  //get the yes select radio button
  const yesSelected = document.getElementById("respondeYes").checked;
  //check if yes was selected
  if (yesSelected) {
    //giva this alert if yes was selected
    alert("Thank you " + name + " for your message, we will contact you via " + email + " shortly.");
  }
  else{
    //else give this alert if no was selected
    alert("Thank you " + name + " for your message.");
  }
  //empy/reset the form
  document.getElementById("myForm").reset();
}


//create background images for all headers, takes in an elementId and the Url
function headerImgFunc(elementID, imgURL){
  //get element
  const imgElement = document.getElementById(elementID);
  //add border
  imgElement.style.border = "2px solid black";
  //add a minimum height for the header
  imgElement.style.minHeight = "400px";
  //set the background to the image, center it vertical and horizontal, make the image cover the entire space and the image should not be repeated
  imgElement.style.background = `url("${imgURL}") center center / cover no-repeat`;
}

//create arrays containing strings (Url) for the images for all slidshows
const slideshows = {
  1: ["bilder/lol.jpg", "bilder/lol2.png"],
  2: ["bilder/Dota2_2.png", "bilder/Dota2.png"],
  3: ["bilder/pokemon3.jpg", "bilder/pokemon1.jpg"],
  4: ["bilder/dota.png", "bilder/dotaMap.jpg"],
  5: ["bilder/castlevania.png", "bilder/castlevania3.jpg"],
  6: ["bilder/hollow.jpg", "bilder/hollow3.png"],
  7: ["bilder/croc.jpg", "bilder/croc2.jpg"],
  8: ["bilder/spyro3.png", "bilder/spyro2.png"],
  9: ["bilder/heartstone1.png", "bilder/heartstone.png"],
  10: ["bilder/gwent.jpg", "bilder/gwent2.jpg"],
  11: ["bilder/mtg.png", "bilder/mtg2.jpg"],
  12: ["bilder/pokemonMTG2.png", "bilder/pokemonMTG.jpg"],
  13: ["bilder/hogwardLegasy3.jpg","bilder/hogwardLegasy.jpg"],
  14: ["bilder/skyrim3.jpg", "bilder/skyrimMap.jpg"],
  15: ["bilder/gta5_4.jpg","bilder/gta5_2.png"],
  16: ["bilder/zelda4.jpg","bilder/zelda3.jpg"],
  17: ["bilder/detroid2.jpg", "bilder/detroidTree.jpg"],
  18: ["bilder/untilDawn3.jpg", "bilder/untilDawn2.jpg"],
  19: ["bilder/witcher3.jpg", "bilder/witcher.jpg"],
  20: ["bilder/rain4.jpg", "bilder/rain.jpg"],
  21: ["bilder/dbd.jpg", "bilder/dbdLobby.jpg"],
  22: ["bilder/take2_3.jpg", "bilder/take2_2.jpg"],
  23: ["bilder/split.jpg", "bilder/split2.jpg"],
  24: ["bilder/evil2.jpg", "bilder/evil3.jpg"]
};

//set current index for all arrays to 0
const currentIndex = {1: 0, 2: 0, 3:0, 4:0, 5:0, 6:0, 7:0, 8:0, 9:0, 10:0, 11:0, 12:0, 13:0,14:0,
  15:0,16:0,17:0,18:0,19:0,20:0,21:0,22:0,23:0,24:0};

// this function takes in two parameters, slidshowId and index, it is called when a button is pressed (se next function)
function showImage(slideshowId, index) {
  //get element with class slideshow-container that matches the slidshow ID
  const container = document.querySelector(`.slideshow-container[data-slideshow="${slideshowId}"]`);
  //get the image inside the container
  const img = container.querySelector("img");
  //get the array that matches the slidshow id
  const images = slideshows[slideshowId];
  //if index is negative it wraps around to the last image 
  if (index < 0) index = images.length - 1;
  //if index is bigger than the array it wraps around to the first image
  if (index >= images.length) index = 0;
  //set current index to the current index
  currentIndex[slideshowId] = index;
  //change image to the new one in the array
  img.src = images[index];
}

//is called when the right button is pressed
function nextImage(button) {
  //get the nearest slideshow-container
  const container = button.closest(".slideshow-container");
  //get the id of data-slideshow
  const id = container.dataset.slideshow;
  //change image
  showImage(id, currentIndex[id] + 1);
}

//is called when the left button is pressed
function prevImage(button) {
  //get the nearest slideshow-container
  const container = button.closest(".slideshow-container");
  //get the id of data-slideshow
  const id = container.dataset.slideshow;
  //change image
  showImage(id, currentIndex[id] - 1);
}