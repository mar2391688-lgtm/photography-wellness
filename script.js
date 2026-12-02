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
lightbox.setAttribute("aria-label", "Enlarged photograph");
document.body.appendChild(lightbox);

// Create the enlarged image
const largeImage = document.createElement("img");
lightbox.appendChild(largeImage);

// Remember the selected photograph
let selectedPhoto = null;

// Open the lightbox
function openLightbox(photo) {
    selectedPhoto = photo;

    largeImage.src = photo.src;
    largeImage.alt = photo.alt;

    if (!lightbox.open) {
        lightbox.showModal();
    }
}

// Add mouse and keyboard controls
photos.forEach(function(photo) {

    photo.setAttribute("tabindex", "0");
    photo.setAttribute("role", "button");
    photo.setAttribute("aria-haspopup", "dialog");
    photo.setAttribute("aria-label", "Enlarge: " + photo.alt);

    // Open photograph when clicked
    photo.addEventListener("click", function() {
        openLightbox(photo);
    });

    // Open photograph with Enter or Space
    photo.addEventListener("keydown", function(event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openLightbox(photo);
        }
    });

});

// Close the lightbox when clicked
lightbox.addEventListener("click", function() {
    lightbox.close();
});

// Return focus to the original photograph
lightbox.addEventListener("close", function() {
    if (selectedPhoto !== null) {
        selectedPhoto.focus();
    }
});

