const recetas = [
    { nombre: "Torta Básica Vainilla (12 huevos)", url: "batidos.html" },
    { nombre: "Torta Marmoleada (Cacao diluido)", url: "batidos.html" },
    { nombre: "Torta de Pan Cande (Desmolde caliente)", url: "especialidades.html" },
    { nombre: "Quesillo Cande (6-9 huevos)", url: "especialidades.html" },
    { nombre: "Torta Chocolate Cande (Café y Vinagre)", url: "especialidades.html" },
    { nombre: "Torta Zanahoria (180°C - 60 min)", url: "especialidades.html" },
    { nombre: "Catalinas Olga (Melao de papelón)", url: "galletas.html" },
    { nombre: "Pan de Arroz (Remojo 6 horas)", url: "especialidades.html" },
    { nombre: "Merengue Italiano (Almíbar 118°C)", url: "postres.html" },
    { nombre: "Ponche Crema (Hasta 25 huevos)", url: "postres.html" },
    { nombre: "Marquesa de Chocolate", url: "postres.html" }
];

function filtrarRecetas() {
    const input = document.getElementById('inputBusqueda').value.toLowerCase();
    const contenedor = document.getElementById('resultadosBusqueda');
    contenedor.innerHTML = '';

    if (input.trim() === '') return;

    const filtradas = recetas.filter(r => r.nombre.toLowerCase().includes(input));

    filtradas.forEach(receta => {
        const a = document.createElement('a');
        a.href = receta.url;
        a.textContent = receta.nombre;
        a.className = 'resultado-item'; 
        // Nota: Agrega estilos para .resultado-item en tu CSS
        contenedor.appendChild(a);
    });
}