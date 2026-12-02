
@charset "utf-8";

/*
    CIS133 Final Project
    Appreciating Everyday Surroundings
    Author: Marco Martinez
    Date: 12/01/2026
    Filename: style.css
*/

/* General Page Styles */

body {
    margin: 0;
    font-family: Arial, sans-serif;
    background-color: #fafafa;
    color: #333333;
    line-height: 1.6;
}

/* Header Styles */

header {
    background-color: white;
    text-align: center;
    padding: 25px;
}

/* Navigation Styles */

nav ul {
    list-style: none;
    padding: 0;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 25px;
}

nav a {
    text-decoration: none;
    color: #333333;
}

nav a:hover {
    color: #666666;
    text-decoration: underline;
}

/* Main Content Styles */

main {
    max-width: 1000px;
    margin: auto;
    padding: 20px;
}

/* Photograph Styles */

figure {
    margin: 0;
    text-align: center;
}

img {
    max-width: 100%;
    height: auto;
}

figcaption {
    color: #666666;
    font-style: italic;
    padding: 10px;
}

/* Section Styles */

section {
    padding: 20px 0;
}

/* Footer Styles */

footer {
    background-color: #eeeeee;
    text-align: center;
    padding: 20px;
    font-size: 0.9em;
}

/* Photography Gallery Styles */

.gallery {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 25px;
}

.gallery figure {
    margin: 0;
}

.gallery img {
    width: 100%;
    height: auto;
    display: block;
}

/* Mobile Layout */

@media screen and (max-width: 600px) {
    .gallery {
        grid-template-columns: 1fr;
    }
}

/* Interactive Gallery Styles */

.gallery img {
    cursor: zoom-in;
    transition: opacity 0.3s ease;
}

.gallery img:hover {
    opacity: 0.85;
}

/* Lightbox Styles */

#lightbox {
    border: none;
    background-color: transparent;
    padding: 0;
    max-width: 90vw;
    max-height: 90vh;
    overflow: hidden;
    cursor: zoom-out;
}

#lightbox::backdrop {
    background-color: rgba(0, 0, 0, 0.9);
}

#lightbox img {
    display: block;
    max-width: 90vw;
    max-height: 85vh;
    width: auto;
    height: auto;
    object-fit: contain;
}

/* Keyboard Accessibility Styles */

.gallery img:focus-visible {
    outline: 3px solid #336699;
    outline-offset: 4px;
}


