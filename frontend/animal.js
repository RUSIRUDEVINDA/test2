document.addEventListener("DOMContentLoaded", () => {
    const factBtn = document.getElementById("factBtn");
    const fact = document.getElementById("fact");

    const facts = [
        "Cats sleep for 70% of their lives!",
        "A group of cats is called a clowder.",
        "Cats can make over 100 vocal sounds.",
        "A cat’s nose print is unique like a human fingerprint."
    ];

    factBtn.addEventListener("click", () => {
        const randomFact = facts[Math.floor(Math.random() * facts.length)];
        fact.textContent = randomFact;
        fact.classList.remove("hidden");
    });
});
