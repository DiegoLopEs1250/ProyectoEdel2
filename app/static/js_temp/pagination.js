function paginarTabla({
    tbodyId,
    rowSelector = "tr",
    rowsPorPagina = 5,
    paginationContainerId
}) {
    const tbody = document.getElementById(tbodyId);
    const paginationContainer = document.getElementById(paginationContainerId);

    if (!tbody || !paginationContainer) return;

    let filas = Array.from(tbody.querySelectorAll(rowSelector));

    filas = filas.filter(fila => !fila.classList.contains("fila-no-paginable"));

    const totalFilas = filas.length;
    const totalPaginas = Math.ceil(totalFilas / rowsPorPagina);

    if (totalFilas === 0 || totalPaginas <= 1) {
        paginationContainer.innerHTML = "";
        filas.forEach(fila => fila.style.display = "");
        return;
    }

    function mostrarPagina(paginaActual) {
        const inicio = (paginaActual - 1) * rowsPorPagina;
        const fin = inicio + rowsPorPagina;

        filas.forEach((fila, index) => {
            fila.style.display = (index >= inicio && index < fin) ? "" : "none";
        });

        renderizarControles(paginaActual);
    }

    function renderizarControles(paginaActual) {
        let html = `<nav><ul class="pagination">`;

        html += `
            <li class="page-item ${paginaActual === 1 ? "disabled" : ""}">
                <a class="page-link" href="#" data-page="${paginaActual - 1}">Anterior</a>
            </li>
        `;

        for (let i = 1; i <= totalPaginas; i++) {
            html += `
                <li class="page-item ${i === paginaActual ? "active" : ""}">
                    <a class="page-link" href="#" data-page="${i}">${i}</a>
                </li>
            `;
        }

        html += `
            <li class="page-item ${paginaActual === totalPaginas ? "disabled" : ""}">
                <a class="page-link" href="#" data-page="${paginaActual + 1}">Siguiente</a>
            </li>
        `;

        html += `</ul></nav>`;

        paginationContainer.innerHTML = html;

        paginationContainer.querySelectorAll(".page-link").forEach(link => {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                const nuevaPagina = parseInt(link.dataset.page);

                if (nuevaPagina >= 1 && nuevaPagina <= totalPaginas) {
                    mostrarPagina(nuevaPagina);
                }
            });
        });
    }

    mostrarPagina(1);
}