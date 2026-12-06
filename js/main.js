// Simulador de stock para materiales pre-entrega-5

const materialesEnStock = ["Cemento", "Cal", "Arena", "Ladrillos", "Hierro"];
function mostrarMensaje(texto) {
    alert(texto);
    console.log(texto);
    
}
function listarMateriales(lista) {
    let reporte = "--- MATERIALES EN STOCK ---\n";
    let indice = 0;

    for (const material of lista) {
        reporte += "[" + indice + "] Producto: " + material + "\n";
        indice++;
    }

    reporte += "\nTotal de materiales: " + lista.length;
    mostrarMensaje(reporte);
}
function agregarMaterialFinal(lista) {
    const nuevo = prompt("Ingrese el nombre del material a agregar al final del stock:");
    if (nuevo !== null && nuevo !== "") {
        lista.push(nuevo);
        mostrarMensaje("Se agrego '" + nuevo + "' al final del inventario.");
    } else {
        mostrarMensaje("Dato no valido. No se agrego ningun material.");
    }
}
function agregarMaterialPrioritario(lista) {
    const prioritario = prompt("Ingrese el material prioritario para ubicar al inicio:");
    if (prioritario !== null && prioritario !== "") {
        lista.unshift(prioritario);
        mostrarMensaje("Se agrego '" + prioritario + "' al inicio como prioridad.");
    } else {
        mostrarMensaje("Dato no valido. No se agrego ningun material.");
    }
}
function eliminarUltimoMaterial(lista) {
    if (lista.length === 0) {
        mostrarMensaje("El inventario esta vacio. No hay materiales para eliminar.");
        return;
    }
    const eliminado = lista.pop();
    mostrarMensaje("Se ha eliminado el elemento: " + eliminado);
}
function buscarMaterial(lista) {
    const buscado = prompt("Ingrese el nombre del material a buscar:");
    if (buscado !== null && buscado !== "") {
        if (lista.includes(buscado)) {
            const posicion = lista.indexOf(buscado);
            mostrarMensaje("Material encontrado: " + buscado + " en la posicion (indice) " + posicion + ".");
        } else {
            mostrarMensaje("El material '" + buscado + "' no se encuentra en el stock.");
        }
    } else {
        mostrarMensaje("Dato no valido para la busqueda.");
    }
}
function reemplazarMaterialPorIndice(lista) {
    if (lista.length === 0) {
        mostrarMensaje("No hay materiales para reemplazar.");
        return;
    }
    const indice = parseInt(prompt("Ingrese el indice (posicion numerica desde 0) a reemplazar:"));
    if (indice >= 0 && indice < lista.length) {
        const nuevoMaterial = prompt("Ingrese el nuevo nombre del material:");
        if (nuevoMaterial !== null && nuevoMaterial !== "") {
            lista.splice(indice, 1, nuevoMaterial);
            mostrarMensaje("Posicion " + indice + " actualizada a: " + nuevoMaterial);
        } else {
            mostrarMensaje("Nombre de material no valido. No se realizo el cambio.");
        }
    } else {
        mostrarMensaje("Indice fuera de rango. No se realizo el cambio.");
    }
}
function iniciarSimulador(nombreDeposito) {
    mostrarMensaje("Bienvenido al sistema de stock de: " + nombreDeposito);

    let opcion = "";

    while (opcion !== "7") {
        opcion = prompt(
            "=== " + nombreDeposito.toUpperCase() + " ===\n" +
            "1. Listar materiales en stock\n" +
            "2. Agregar material al final\n" +
            "3. Agregar material prioritario al inicio\n" +
            "4. Eliminar ultimo material\n" +
            "5. Buscar material y ver indice\n" +
            "6. Reemplazar material por indice\n" +
            "7. Salir\n\n" +
            "Ingrese una opcion (1 al 7):"
        );

        switch (opcion) {
            case "1":
                listarMateriales(materialesEnStock);
                break;
            case "2":
                agregarMaterialFinal(materialesEnStock);
                break;
            case "3":
                agregarMaterialPrioritario(materialesEnStock);
                break;
            case "4":
                eliminarUltimoMaterial(materialesEnStock);
                break;
            case "5":
                buscarMaterial(materialesEnStock);
                break;
            case "6":
                reemplazarMaterialPorIndice(materialesEnStock);
                break;
            case "7":
                mostrarMensaje("Gracias por usar el sistema de " + nombreDeposito + ".");
                break;
            default:
                mostrarMensaje("Opcion invalida. Por favor ingrese un numero del 1 al 7.");
                break;
        }
    }
}
iniciarSimulador("DEPOSITO CENTRAL");