function toggleMenu() {
    document.getElementById("menu").classList.toggle("activo");
}

window.onload = () => {
    filtrar('modelaje'); // SOLO modelaje al inicio
    // Removido: filtrarVideos('todos'); para que videos no se muestren inicialmente
};

function filtrar(categoria) {
    const imgs = document.querySelectorAll(".galeria-pinterest img");

    imgs.forEach((img, i) => {
        img.classList.remove("visible");

        if (img.classList.contains(categoria)) {
            img.style.display = "block";

            setTimeout(() => {
                img.classList.add("visible");
            }, i * 100);
        } else {
            img.style.display = "none";
        }
    });

    mostrarSeccion("fotos");
}

// function filtrarVideos(categoria) {
//     const videos = document.querySelectorAll(".galeria video");

//     videos.forEach(video => {

//         if (categoria === "todos" || video.classList.contains(categoria)) {
//             video.style.display = "block";
//         } else {
//             video.style.display = "none";
//         }

//     });

//     mostrarSeccion("videos");
// }

function mostrarSeccion(id) {
    document.querySelectorAll("section").forEach(sec => {
        sec.style.display = "none";
    });

    document.getElementById(id).style.display = "block";
}

