// ===== Mock Data ===== 
const clientes = [
    { id: 1, nombre: "Juan Perez", empresa: "Tech Solutions", estado: "activo", ventas: 12000 },
    { id: 2, nombre: "Maria Lopez", empresa: "Diseños Creativos", estado: "inactivo", ventas: 0 },
    { id: 3, nombre: "Carlos Ruiz", empresa: "Tech Solutions", estado: "inactivo", ventas: 5000 },
    { id: 4, nombre: "Ana Garcia", empresa: "Marketing Pro", estado: "activo", ventas: 22000 },
    { id: 5, nombre: "Luis Fernandez", empresa: "Comercializadora X", estado: "activo", ventas: 8500 }
];

// ===== DOM =====
const buscadorEl = document.getElementById("buscador");
const filtroEstadoEl = document.getElementById("filtroEstado");
const tablaClientesEl = document.getElementById("tablaClientes");
const totalVentasEl = document.getElementById("totalVentas");
const contadorEl = document.getElementById("contador");
const sinResultadosEl = document.getElementById("sinResultados");

// ===== Estado de filtros =====
let textoBusqueda = "";
let estadoFiltro = "todos";

// ===== Helpers =====
function normalizar(texto) {
    return (texto ?? "").toString().toLowerCase().trim();
}

function formatearMonedaMXN(valor) {
    return new Intl.NumberFormat("es-MX", {
        style: "currency",
        currency: "MXN"
    }).format(valor);
}

// ===== Lógica principal =====
function obtenerClientesFiltrados() {
    const texto = normalizar(textoBusqueda);

    return clientes.filter((c) => {
        const coincideTexto =
            texto === "" ||
            normalizar(c.nombre).includes(texto) ||
            normalizar(c.empresa).includes(texto);

        const coincideEstado =
            estadoFiltro === "todos" || c.estado === estadoFiltro;

        return coincideTexto && coincideEstado;
    });
}

function renderTabla(lista) {
    tablaClientesEl.innerHTML = "";

    for (const c of lista) {
        const tr = document.createElement("tr");

        const tdNombre = document.createElement("td");
        tdNombre.textContent = c.nombre;

        const tdEmpresa = document.createElement("td");
        tdEmpresa.textContent = c.empresa;

        const tdEstado = document.createElement("td");
        const badge = document.createElement("span");
        badge.className = `estado ${c.estado}`; // usa el CSS .estado.activo / .estado.inactivo
        badge.textContent = c.estado;
        tdEstado.appendChild(badge);

        const tdVentas = document.createElement("td");
        tdVentas.className = "num";
        tdVentas.textContent = formatearMonedaMXN(c.ventas);

        tr.appendChild(tdNombre);
        tr.appendChild(tdEmpresa);
        tr.appendChild(tdEstado);
        tr.appendChild(tdVentas);

        tablaClientesEl.appendChild(tr);
    }
}

function renderResumen(lista) {
    const total = lista.reduce((acc, c) => acc + c.ventas, 0);

    contadorEl.textContent = `Mostrando ${lista.length} de ${clientes.length}`;
    totalVentasEl.textContent = `Total ventas visibles: ${formatearMonedaMXN(total)}`;

    // Mostrar/ocultar mensaje de vacío
    sinResultadosEl.hidden = lista.length !== 0;
}

function actualizarUI() {
    const filtrados = obtenerClientesFiltrados();
    renderTabla(filtrados);
    renderResumen(filtrados);
}

// ===== Eventos =====
buscadorEl.addEventListener("input", (e) => {
    textoBusqueda = e.target.value;
    actualizarUI();
});

filtroEstadoEl.addEventListener("change", (e) => {
    estadoFiltro = e.target.value;
    actualizarUI();
});

// ===== Init =====
actualizarUI();
