function getRandomColor() {
    var characters = [1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];
    let color = "#";

    for (var i = 0; i < 6; i++) {
        let randomIndex = Math.floor(Math.random() * characters.length);
        color += characters[randomIndex];
    }

    return color;
}

// Example usage
console.log(getRandomColor()); // e.g. "#A3F9C4"

var buttonchangecolor = document.getElementById("buttono");
buttonchangecolor.addEventListener("click", ()=> {
    document.getElementById("color-container").style.backgroundColor = getRandomColor();

})