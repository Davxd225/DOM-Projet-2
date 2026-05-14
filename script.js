// Attendre le chargement du DOM

document.addEventListener("DOMContentLoaded", () => {

    // Sélection des éléments

    const colorBox =
        document.getElementById("color-box");

    const changeColorBtn =
        document.getElementById("change-color-btn");

    // Fonction pour générer une couleur aléatoire

    function getRandomColor(){

        const letters =
            "0123456789ABCDEF";

        let color = "#";

        for(let i = 0; i < 6; i++){

            color += letters[
                Math.floor(Math.random() * 16)
            ];

        }

        return color;
    }

    // Changer la couleur au clic

    changeColorBtn.addEventListener("click", () => {

        const randomColor =
            getRandomColor();

        colorBox.style.backgroundColor =
            randomColor;

    });

});