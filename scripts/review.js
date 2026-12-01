
let submit = Number(localStorage.getItem("review"))
submit++

localStorage.setItem("review", submit)

document.getElementById("current-year").textContent = new Date().getFullYear();

document.getElementById("lastModified").textContent = document.lastModified;