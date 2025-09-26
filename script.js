document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("formulario");
    const inputDato = document.getElementById("dato");
    const lista = document.getElementById("lista");

    // Contenedor de mensaje de confirmación
    const mensajeConfirm = document.createElement("div");
    mensajeConfirm.style.textAlign = "center";
    mensajeConfirm.style.color = "#4CAF50";
    mensajeConfirm.style.marginTop = "10px";
    mensajeConfirm.style.fontWeight = "bold";
    mensajeConfirm.style.display = "none"; // oculto por defecto
    formulario.appendChild(mensajeConfirm);

    // --- Recuperar mensajes guardados en localStorage ---
    let mensajesGuardados = JSON.parse(localStorage.getItem("mensajes")) || [];
    mensajesGuardados.forEach(texto => {
        const li = document.createElement("li");
        li.textContent = texto;
        lista.appendChild(li);
    });

    formulario.addEventListener("submit", (e) => {
        e.preventDefault(); // evita recarga de página

        const texto = inputDato.value.trim();

        if (texto !== "") {
            // Crear un <li> y agregarlo a la lista
            const li = document.createElement("li");
            li.textContent = texto;
            lista.appendChild(li);

            // Guardar en localStorage
            mensajesGuardados.push(texto);
            localStorage.setItem("mensajes", JSON.stringify(mensajesGuardados));

            // Mostrar mensaje de confirmación temporal
            mensajeConfirm.textContent = "✅ Dato guardado";
            mensajeConfirm.style.display = "block";
            setTimeout(() => {
                mensajeConfirm.style.display = "none";
            }, 2000); // desaparece después de 2 segundos

            // Limpiar el campo
            inputDato.value = "";

            // Scroll automático al último mensaje
            lista.scrollTop = lista.scrollHeight;
        }
    });
});
