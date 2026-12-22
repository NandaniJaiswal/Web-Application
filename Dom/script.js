const box1 = document.getElementById("box1");
const box2 = document.getElementById("box2");
const box3 = document.getElementById("box3");
const box4 = document.getElementById("box4");

// First box
box1.addEventListener("mouseenter", function() {
    box1.style.backgroundColor = "pink";
});

box1.addEventListener("mouseleave", function() {
    box1.style.backgroundColor = "white";
});

// Second box
box2.addEventListener("mouseenter", function() {
    box2.style.backgroundColor = "lightblue";
});

box2.addEventListener("mouseleave", function() {
    box2.style.backgroundColor = "white";
});

// Third box
box3.addEventListener("mouseenter", function() {
    box3.style.backgroundColor = "lavender";
});

box3.addEventListener("mouseleave", function() {
    box3.style.backgroundColor = "white";
});

// Fourth box
box4.addEventListener("mouseenter", function() {
    box4.style.backgroundColor = "lightgreen";
});

box4.addEventListener("mouseleave", function() {
    box4.style.backgroundColor = "white";
});
