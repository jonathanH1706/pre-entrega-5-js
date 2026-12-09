// Simulador de stock para materiales pre-entrega-5 

class Material {
    constructor(nombre, precio, stock, proveedor) {
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
        this.proveedor = proveedor;
    }

    vender(cantidad) {
        if (cantidad <= 0 || isNaN(cantidad)) {
            return { ok: false, mensaje: "Cantidad invalida para vender." };
        }
        if (this.stock < cantidad) {
            return { ok: false, mensaje: "Stock insuficiente de " + this.nombre + " (disponible: " + this.stock + ")." };
        }
        this.stock -= cantidad;
        return { ok: true, mensaje: "Venta registrada: -" + cantidad + " de " + this.nombre + ". Stock restante: " + this.stock };
    }

    aplicarDescuento(porcentaje) {
        if (porcentaje <= 0 || porcentaje >= 100 || isNaN(porcentaje)) {
            return { ok: false, mensaje: "Porcentaje de descuento invalido." };
        }
        this.precio = Number((this.precio * (1 - porcentaje / 100)).toFixed(2));
        return { ok: true, mensaje: "Nuevo precio de " + this.nombre + ": $" + this.precio };
    }
}

const material1 = new Material("Cemento", 8500, 25, "Holcim");
const material2 = new Material("Cal", 4200, 18, "Cacique");
const material3 = new Material("Arena", 3500, 30, "Arenera Norte");
const material4 = new Material("Ladrillos", 220, 150, "Ceramica Quilmes");

// Verificacion inicial en consola de instancias y mutacion de estado
material1.vender(5);
console.log("Instancias iniciales con new:", material1, material2, material3, material4);

const materialesEnStock = [material1, material2, material3, material4];

function mostrarMensaje(texto) {
    alert(texto);
    console.log(texto);
}

function listarMateriales(lista) {
    if (lista.length === 0) {
        mostrarMensaje("No hay materiales en stock.");
        return;
    }

    let reporte = "--- MATERIALES EN STOCK ---\n";
    lista.forEach((material, indice) => {
        reporte += "[" + indice + "] " + material.nombre +
            " | Precio: $" + material.precio +
            " | Stock: " + material.stock +
            " | Prov: " + material.proveedor + "\n";
    });

    reporte += "\nTotal de materiales: " + lista.length;
    mostrarMensaje(reporte);
}

function agregarMaterial(lista) {
    const nombre = prompt("Ingrese el nombre del material:");
    const precio = Number(prompt("Ingrese el precio unitario:"));
    const stock = parseInt(prompt("Ingrese el stock inicial:"), 10);
    const proveedor = prompt("Ingrese el proveedor:");

    if (!nombre || isNaN(precio) || precio < 0 || isNaN(stock) || stock < 0 || !proveedor) {
        mostrarMensaje("Datos invalidos. No se agrego ningun material.");
        return;
    }

    const nuevoMaterial = new Material(nombre, precio, stock, proveedor);
    lista.push(nuevoMaterial);
    console.log("Nuevo objeto creado con new:", nuevoMaterial);
    mostrarMensaje("Se agrego '" + nuevoMaterial.nombre + "' al inventario.");
}

function venderMaterial(lista) {
    if (lista.length === 0) {
        mostrarMensaje("No hay materiales en stock.");
        return;
    }

    const nombreBuscado = prompt("Ingrese el nombre del material a vender:");
    const encontrado = lista.find(
        (m) => m.nombre.toLowerCase() === (nombreBuscado || "").toLowerCase()
    );

    if (!encontrado) {
        mostrarMensaje("No se encontro el material '" + nombreBuscado + "'.");
        return;
    }

    const cantidad = parseInt(prompt("Ingrese la cantidad a vender de " + encontrado.nombre + ":"), 10);
    const resultado = encontrado.vender(cantidad);
    mostrarMensaje(resultado.mensaje);
}

function buscarMaterial(lista) {
    const buscado = prompt("Ingrese el nombre del material a buscar:");
    if (!buscado) {
        mostrarMensaje("Dato no valido para la busqueda.");
        return;
    }

    const indice = lista.findIndex(
        (m) => m.nombre.toLowerCase() === buscado.toLowerCase()
    );

    if (indice !== -1) {
        const m = lista[indice];
        mostrarMensaje(
            "Encontrado en posicion [" + indice + "]: " + m.nombre +
            " | Precio: $" + m.precio +
            " | Stock: " + m.stock +
            " | Proveedor: " + m.proveedor
        );
    } else {
        mostrarMensaje("El material '" + buscado + "' no se encuentra en el stock.");
    }
}

function iniciarSimulador(nombreDeposito) {
    mostrarMensaje("Bienvenido al sistema de stock de: " + nombreDeposito);

    let opcion = "";

    while (opcion !== "5") {
        opcion = prompt(
            "=== " + nombreDeposito.toUpperCase() + " ===\n" +
            "1. Listar materiales en stock\n" +
            "2. Agregar nuevo material (new Material)\n" +
            "3. Registrar venta (descontar stock)\n" +
            "4. Buscar material\n" +
            "5. Salir\n\n" +
            "Ingrese una opcion (1 al 5):"
        );

        switch (opcion) {
            case "1":
                listarMateriales(materialesEnStock);
                break;
            case "2":
                agregarMaterial(materialesEnStock);
                break;
            case "3":
                venderMaterial(materialesEnStock);
                break;
            case "4":
                buscarMaterial(materialesEnStock);
                break;
            case "5":
                mostrarMensaje("Gracias por usar el sistema de " + nombreDeposito + ".");
                break;
            default:
                mostrarMensaje("Opcion invalida. Por favor ingrese un numero del 1 al 5.");
                break;
        }
    }
}

iniciarSimulador("DEPOSITO CENTRAL");
