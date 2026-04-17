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

const recetas = [
    // ... (mantén las anteriores y agrega estas)
    { nombre: "Torta Valeva 1kg (8 huevos)", url: "batidos.html" },
    { nombre: "Torta Blanca (10 huevos)", url: "batidos.html" },
    { nombre: "Torta de Guayaba (con Yogurt)", url: "especialidades.html" },
    { nombre: "Quesillo Gobbta's (Leche en polvo)", url: "especialidades.html" },
    { nombre: "Masa de Pan (Levadura y leche tibia)", url: "especialidades.html" },
    { nombre: "Bizcochuelo Tres Leches", url: "postres.html" },
    { nombre: "Torta Taza Brownie (Microondas)", url: "postres.html" },
    { nombre: "Torta de Plátanos (con Vino)", url: "especialidades.html" }
];

const recetas = [
    { nombre: "Torta Básica Vainilla (12 huevos)", url: "batidos.html" },
    { nombre: "Torta de Chocolate Marmoleada (Taller)", url: "batidos.html" },
    { nombre: "Torta Marmoleada Casera (2 huevos)", url: "batidos.html" },
    { nombre: "Torta Valeva 1kg (8 huevos)", url: "batidos.html" },
    { nombre: "Torta Blanca #1 (10 huevos)", url: "batidos.html" },
    { nombre: "Torta de Chocolate Valeva (Agua caliente)", url: "batidos.html" },
    { nombre: "Torta de Pan Cande (Desmolde caliente)", url: "especialidades.html" },
    { nombre: "Quesillo Cande (6-9 huevos)", url: "especialidades.html" },
    { nombre: "Torta Chocolate Cande (Café y Vinagre)", url: "especialidades.html" },
    { nombre: "Torta Zanahoria Valeva (60 min)", url: "especialidades.html" },
    { nombre: "Pan de Arroz (Remojo 6 horas)", url: "especialidades.html" },
    { nombre: "Torta de Guayaba (Yogurt)", url: "especialidades.html" },
    { nombre: "Quesillo Gobbta's (Cocción lenta)", url: "especialidades.html" },
    { nombre: "Masa de Pan (Leche tibia)", url: "especialidades.html" },
    { nombre: "Torta Auyama/Cambur (Sartén)", url: "especialidades.html" },
    { nombre: "Torta de Plátanos (Vino)", url: "especialidades.html" },
    { nombre: "Catalinas Olga (Melao)", url: "galletas.html" },
    { nombre: "Galletas Harina PAN", url: "galletas.html" },
    { nombre: "Torta de Pasta Seca (Sin grasa)", url: "galletas.html" },
    { nombre: "Merengue Italiano (118°C)", url: "postres.html" },
    { nombre: "Ponche Crema (25 huevos)", url: "postres.html" },
    { nombre: "Marquesa de Chocolate", url: "postres.html" },
    { nombre: "Postre de Limón (Leche congelada)", url: "postres.html" },
    { nombre: "Pudín de Plátano Maduro", url: "postres.html" },
    { nombre: "Torta Taza Brownie", url: "postres.html" },
    { nombre: "Torta Taza Kailey", url: "postres.html" },
    { nombre: "Bizcochuelo Tres Leches", url: "postres.html" },
    { nombre: "Crema Chocolate/Ganache", url: "postres.html" },
    { nombre: "Glaseado de Azúcar", url: "postres.html" },
    { nombre: "Selva Negra (Chocolate y Cerezas)", url: "postres.html" },
    { nombre: "Pai de Limón (Merengue 118°C)", url: "postres.html" }
];
