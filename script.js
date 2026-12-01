const loadBtn = document.getElementById("loadBtn");
const charactersContainer = document.getElementById("characters");

loadBtn.addEventListener("click", async () => {
    charactersContainer.innerHTML = "<p>Loading characters...</p>";

    try {
        const response = await fetch(
            "https://rickandmortyapi.com/api/character"
        );

        const data = await response.json();

        charactersContainer.innerHTML = "";

        data.results.forEach((character) => {
            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <img src="${character.image}" alt="${character.name}">
                <h2>${character.name}</h2>
                <p>Status: ${character.status}</p>
                <p>Species: ${character.species}</p>
            `;

            charactersContainer.appendChild(card);
        });

    } catch (error) {
        charactersContainer.innerHTML =
            "<p>Failed to load characters. Please try again.</p>";

        console.error("Error:", error);
    }
});