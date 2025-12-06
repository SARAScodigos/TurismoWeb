function mostrarMensaje() {
    alert("Gracias por elegirnos 🏞🌋. Pronto nos pondremos en contacto contigo.");
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Tu mensaje ha sido enviado correctamente ✅");
        form.reset();
    });
});