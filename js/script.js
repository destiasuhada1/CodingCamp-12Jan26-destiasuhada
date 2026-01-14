// Welcome Name
const nameInput = document.getElementById("name");
const userName = document.getElementById("userName");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");


// Mobile NavBar
menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  menuToggle.textContent = navMenu.classList.contains("active") ? "✕" : "☰";
});

nameInput.addEventListener("input", function () {
  userName.textContent = nameInput.value || "Guest";
});

// Company Image Navigation
const images = [
  "assets/Prof-Perusahaan.png",
  "assets/Prof-Perusahaan2.png"
];

let currentImage = 0;

const companyImage = document.getElementById("companyImage");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

nextBtn.addEventListener("click", () => {
  currentImage = (currentImage + 1) % images.length;
  companyImage.src = images[currentImage];
});

prevBtn.addEventListener("click", () => {
  currentImage = (currentImage - 1 + images.length) % images.length;
  companyImage.src = images[currentImage];
});



// MESSAGE FORM
document.getElementById("messageForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const dob = document.getElementById("dob").value;
  const gender = document.querySelector('input[name="gender"]:checked').value;
  const msg = document.getElementById("msg").value;

document.getElementById("resultBox").innerHTML = `
  <h3>Submitted Data</h3>
  <p><strong>Name:</strong> ${name}</p>
  <p><strong>Email:</strong> ${email}</p>
  <p><strong>Phone Number:</strong> ${phone}</p>
  <p><strong>Date of Birth:</strong> ${dob}</p>
  <p><strong>Gender:</strong> ${gender}</p>
  <p><strong>Message:</strong> ${msg}</p>
`;
});

