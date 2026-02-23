const btn = document.getElementById("btn-nav");
btn.addEventListener("click", onclick);

function onclick() {
    const isBlack = document.body.style.backgroundColor === "black";
    if (isBlack) {
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
    } else {
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
    }
}
