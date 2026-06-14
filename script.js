const container = document.getElementById("characters");

const API_URL = "https://dragonball-api.com/api/characters";

async function loadCharacters() {

    try {

        const response = await fetch(API_URL);

        const data = await response.json();

        data.items.forEach(character => {

            const card = document.createElement("div");

            card.className = "col-md-4";

            card.innerHTML = `
                <div class="card shadow">

                    <img
                        src="${character.image}"
                        class="card-img-top"
                        alt="${character.name}"
                    >

                    <div class="card-body">

                        <h5 class="card-title">
                            ${character.name}
                        </h5>

                        <p class="ki">
                            KI: ${character.ki}
                        </p>

                        <p class="card-text">
                            ${character.description || "Sin descripción"}
                        </p>

                    </div>

                </div>
            `;

            container.appendChild(card);

        });

    } catch(error){

        console.error(error);

        container.innerHTML = `
            <div class="alert alert-danger">
                Error al cargar personajes
            </div>
        `;
    }

}

loadCharacters();