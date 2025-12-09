//Form Validation

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const message = document.getElementById("message");

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const phoneError = document.getElementById("phone-error");
    const messageError = document.getElementById("message-error");

    [nameError, emailError, phoneError, messageError].forEach(err => err.textContent = "");
    [name, email, phone, message].forEach(input => input.classList.remove("error-border"));

    let valid = true;
    if (name.value.trim() === "") {
        nameError.textContent = "Please enter your name.";
        name.classList.add("error-border");
        valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === "") {
        emailError.textContent = "Email is required.";
        email.classList.add("error-border");
        valid = false;
    } else if (!emailPattern.test(email.value.trim())) {
        emailError.textContent = "Enter a valid email address.";
        email.classList.add("error-border");
        valid = false;
    }
    const phonePattern = /^[0-9]{6,15}$/;
    if (phone.value.trim() === "") {
        phoneError.textContent = "Phone number is required.";
        phone.classList.add("error-border");
        valid = false;
    } else if (!phonePattern.test(phone.value.trim())) {
        phoneError.textContent = "Phone must be numbers only (6–15 digits).";
        phone.classList.add("error-border");
        valid = false;
    }

    if (message.value.trim().length < 10) {
        messageError.textContent = "Message must be at least 10 characters.";
        message.classList.add("error-border");
        valid = false;
    }
    if (valid) {
        alert("Form submitted successfully ✔️");
        this.submit();
    }
});

//Slider Functionality

const slides = document.querySelectorAll(".offers .box");
let index = 1;
function showSlide(i) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[i].classList.add("active");
}
document.getElementById("next").addEventListener("click", () => {
    index++;
    if (index > slides.length - 1) index = 0;
    showSlide(index);
});
document.getElementById("prev").addEventListener("click", () => {
    index--;
    if (index < 0) index = slides.length - 1;
    showSlide(index);
});
showSlide(index);

//Gallery Lightbox

let BoxContainer = document.getElementById("boxContainer");
let boxItem = document.getElementById("boxItem");
let nextBtn = document.getElementById("g-next");
let prevBtn = document.getElementById("g-prev");
let closeBtn = document.getElementById("g-close");
let images = document.querySelectorAll(".gallery img");

let currentIndex = 0;
let imagesArr = Array.from(images);
function showImage(index) {
    boxItem.style.backgroundImage = `url(${imagesArr[index].src})`;
}
imagesArr.forEach((img, index) => {
    img.addEventListener("click", () => {
        currentIndex = index;
        BoxContainer.style.display = "flex";
        showImage(currentIndex);
    });
});
closeBtn.addEventListener("click", () => {
    BoxContainer.style.display = "none";
});
nextBtn.addEventListener("click", () => {
    currentIndex++;
    if (currentIndex === imagesArr.length) currentIndex = 0;
    showImage(currentIndex);
});
prevBtn.addEventListener("click", () => {
    currentIndex--;
    if (currentIndex < 0) currentIndex = imagesArr.length - 1;
    showImage(currentIndex);
});
BoxContainer.addEventListener("click", (e) => {
    if (e.target === BoxContainer) {
        BoxContainer.style.display = "none";
    }
});
