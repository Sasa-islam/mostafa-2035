const circles = document.querySelectorAll(".circle");

circles.forEach(circle => {
    const id = circle.getAttribute("data-id");

    const saved = localStorage.getItem("circle-" + id);
    if (saved) {
        circle.textContent = saved;
    }

    circle.addEventListener("click", () => {
        if (circle.textContent === "✔") {
            circle.textContent = "✖";
        } else if (circle.textContent === "✖") {
            circle.textContent = "";
        } else {
            circle.textContent = "✔";
        }

        localStorage.setItem("circle-" + id, circle.textContent);
    });
});
