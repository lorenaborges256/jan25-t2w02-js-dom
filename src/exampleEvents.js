

// when spacebar is pressed, 
// add a new testimonial to the testimonial container 

let testimonialContainer3 = document.getElementById("testimonials");
console.log(testimonialContainer3);
console.log("events file is loaded and working");

window.addEventListener("keydown", (eventData) => {
	// when key is pressed, do stuff 
	console.log(eventData.code, eventData.code.toLowerCase());
	if (eventData.code.toLowerCase() != "space"){
		return;
	}

	// Creating elements on the page 
	let newTestimonial = document.createElement("article");
	let newTestimonialHeading = document.createElement("h3");
	let newTestimonialContent = document.createElement("p");

	testimonialContainer3.appendChild(newTestimonial);

	newTestimonial.appendChild(newTestimonialHeading);
	newTestimonial.appendChild(newTestimonialContent);

	newTestimonialHeading.innerText = "Bananas!";
	newTestimonialContent.innerHTML = "<h2>A very nice fruit for juices!</h2>";

	newTestimonial.className = "testimonial";

});