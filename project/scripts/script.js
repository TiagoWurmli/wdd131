const currentYear = new Date().getFullYear();

document.getElementById("currentyear").textContent = currentYear;

document.getElementById("lastModified").textContent =
    "Last Modification: " + document.lastModified;

// Animal facts
const animalFacts = [
    "A toucan's large bill helps it reach fruit on branches that might otherwise be difficult to access.",
    "Giant anteaters use their long, sticky tongues to collect ants and termites.",
    "Turtles have a shell that is connected to their skeleton.",
    "A giant anteater can eat thousands of ants and termites in a single day.",
    "Toco toucans use their large bills to help regulate their body temperature.",
    "Some freshwater turtles can absorb oxygen through specialized tissues while underwater."
];

// Display a random animal fact
const randomFact = document.getElementById("random-fact");

if (randomFact) {
    const randomIndex = Math.floor(Math.random() * animalFacts.length);
    randomFact.textContent = animalFacts[randomIndex];
}

// Animal statistics
const animalStatistics = [
    {
        id: "turtle-count",
        count: 364
    },
    {
        id: "anteater-count",
        count: 10
    },
    {
        id: "toucan-count",
        count: 50
    }
];

// Display animal statistics
animalStatistics.forEach((animal) => {
    const statisticElement = document.getElementById(animal.id);

    if (statisticElement) {
        statisticElement.textContent = animal.count;
    }
});


// Favorite Animal Interaction
const favoriteButtons = document.querySelectorAll(".favorite-button");
const favoriteMessages = document.querySelectorAll(".favorite-message");

favoriteButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const animal = button.dataset.animal;

        // Clear previous messages
        favoriteMessages.forEach((message) => {
            message.textContent = "";
        });

        // Display the selected favorite animal
        const message = button.nextElementSibling;
        message.textContent = "Your favorite animal is " + animal + "!";
    });
});
