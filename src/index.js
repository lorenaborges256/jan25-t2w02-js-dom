console.log("index.js has loaded!");

// get a count of testimonials on the page 
// 1. find the testimonials container 
let testimonialContainer = document.getElementById("testimonials");
console.log(testimonialContainer);
console.log(testimonialContainer.children);
// 2. count the number of elements in the container 

console.log(testimonialContainer.children.length);

// alt way to get count of testimonials on the page 
console.log(document.getElementsByClassName("testimonial").length);
// 		   (function that returns array().length)
// 		   (array.length);


// alt alt way to get count 
let testimonialContainer2 = document.getElementById("testimonials");
let containerChildren = testimonialContainer2.getElementsByClassName("testimonial");

// Creating elements on the page 
let newTestimonial = document.createElement("article");
let newTestimonialHeading = document.createElement("h3");
let newTestimonialContent = document.createElement("p");

testimonialContainer2.appendChild(newTestimonial);

newTestimonial.appendChild(newTestimonialHeading);
newTestimonial.appendChild(newTestimonialContent);

newTestimonialHeading.innerText = "Bananas!";
newTestimonialContent.innerHTML = "<h2>A very nice fruit for juices!</h2>";

newTestimonial.className = "testimonial";


// removing content from the page 
let targetToRemove = document.getElementsByClassName("testimonial")[1];
targetToRemove.remove();
// Pick one or the other technique to remove content from the page 
// testimonialContainer2.removeChild(targetToRemove)
