

const profileImage = document.getElementById("profileImage");
const photoInput = document.getElementById("photoInput");
const imageContainer = document.querySelector(".image-container");

// Load saved photo from localStorage on page load
function loadSavedPhoto() {
    const savedPhoto = localStorage.getItem("profilePhoto");
    if (savedPhoto) {
        profileImage.src = savedPhoto;
    }
}

// Add click event to open file picker
imageContainer.addEventListener("click", () => {
    photoInput.click();
});

// Handle file selection and save
photoInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    
    if (file) {
        // Validate file is an image
        if (!file.type.startsWith("image/")) {
            alert("Please select an image file");
            return;
        }

        const reader = new FileReader();
        
        reader.onload = (event) => {
            const imageData = event.target.result;
            // Save to localStorage
            localStorage.setItem("profilePhoto", imageData);
            // Update image source
            profileImage.src = imageData;
            // Reset input so same file can be selected again
            photoInput.value = "";
        };
        
        reader.readAsDataURL(file);
    }
});

// Load photo when page loads
loadSavedPhoto();


// Typing Animation


const roles = [
    "Full Stack Developer",
    "AI/ML Enthusiast",
    "IEEE EMBS Chairperson",
    "Tech Explorer"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingText = document.getElementById("typing-text");

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!isDeleting) {
        typingText.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typingText.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            roleIndex++;

            if (roleIndex === roles.length) {
                roleIndex = 0;
            }
        }
    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();


// Scroll Reveal Animation

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.2
});


document.querySelectorAll(
    ".skill-card, .project-card"
).forEach(el => {

    el.classList.add("hidden");
    observer.observe(el);

});


// Navbar Background Change

window.addEventListener("scroll", () => {

    const navbar =
        document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.style.background =
            "rgba(15,23,42,0.98)";

    } else {

        navbar.style.background =
            "rgba(15,23,42,0.90)";
    }

});


// Active Navigation Link

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href")
            === "#" + current
        ) {
            link.classList.add("active");
        }

    });

});


// Smooth Button Hover Animation

const buttons =
    document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform =
            "translateY(-5px)";
    });

    button.addEventListener("mouseleave", () => {

        button.style.transform =
            "translateY(0px)";
    });

});


// Welcome Message

window.onload = () => {

    console.log(
        "Welcome to Rajeshwari Portfolio"
    );

};
const form = document.getElementById("contactForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value
    };

    try {

        const response = await fetch(
            "http://localhost:5000/api/contact",
            {
                method: "POST",
                headers: {
                    "Content-Type":"application/json"
                },
                body: JSON.stringify(data)
            }
        );

        const result = await response.json();

        alert("Message Sent Successfully!");

        form.reset();

    } catch(error){

        alert("Error Sending Message");

    }

});
