const currentYear = new Date().getFullYear();

document.getElementById("currentyear").textContent = currentYear;

document.getElementById("lastModified").textContent =
    "Last Modification: " + document.lastModified;
// PRODUCT ARRAY
const products = [
    {
        id: "fc-1888",
        name: "flux capacitor",
        averagerating: 4.5
    },
    {
        id: "fc-2050",
        name: "power laces",
        averagerating: 4.7
    },
    {
        id: "fs-1987",
        name: "time circuits",
        averagerating: 3.5
    },
    {
        id: "ac-2000",
        name: "low voltage reactor",
        averagerating: 3.9
    },
    {
        id: "jj-1969",
        name: "warp equalizer",
        averagerating: 5.0
    }
];

// POPULATE PRODUCT OPTIONS
const productSelect = document.querySelector("#product");

if (productSelect) {
    products.forEach(product => {
        let option = document.createElement("option");
        option.value = product.id;
        option.textContent = product.name;
        productSelect.appendChild(option);
    });
}

// COUNT COMPLETED REVIEWS
const form = document.querySelector(".wf1");

if (form) {
    form.addEventListener("submit", function() {
        sessionStorage.setItem("reviewSubmitted", "true");
    });
}

const reviewCount = document.querySelector("#reviewCount");

if (reviewCount) {
    if (sessionStorage.getItem("reviewSubmitted") === "true") {
        let reviews = Number(localStorage.getItem("reviewsCompleted")) || 0;

        reviews++;

        localStorage.setItem("reviewsCompleted", reviews);

        sessionStorage.removeItem("reviewSubmitted");
    }

    reviewCount.textContent = localStorage.getItem("reviewsCompleted") || 0;
}
