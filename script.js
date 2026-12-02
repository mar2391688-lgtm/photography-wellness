
"use strict";

/*
    CIS133 Final Project
    Appreciating Everyday Surroundings
    Author: Marco Martinez
    Date: 12/01/2026
    Filename: script.js
*/

// Select all gallery photographs
const photos = document.querySelectorAll(".gallery img");

// Create the lightbox
const lightbox = document.createElement("dialog");
lightbox.id = "lightbox";
document.body.appendChild(lightbox);

// Add a click event to each photograph
photos.forEach(function(photo) {

    photo.addEventListener("click", function() {

        const largeImage = document.createElement("img");

        largeImage.src = photo.src;
        largeImage.alt = photo.alt;

        lightbox.replaceChildren(largeImage);
        lightbox.showModal();

    });

});

// Close the lightbox when clicked
lightbox.addEventListener("click", function() {
    lightbox.close();
});
