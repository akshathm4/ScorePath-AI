
const startButton = document.getElementById("startButton");

startButton.addEventListener("click", function() {
    document.getElementById("practice").scrollIntoView({
        behavior: "smooth"
    });
});
