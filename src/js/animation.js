document.getElementById("launch-btn").addEventListener("click", () => {
    document.getElementById("rocket-div").classList.add("rocket-launching");
});

document.getElementById("rocket-div").addEventListener("animationend", () => {
    document.getElementById("rocket-div").classList.remove("rocket-launching");
});