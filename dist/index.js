"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// 1. Clase Bloque
class Bloque {
    constructor(tipo, dureza, recurso) {
        this.tipoBloque = tipo;
        this.dureza = dureza;
        this.recursoQueEntrega = recurso;
    }
    romper() {
        return this.recursoQueEntrega;
    }
}
// 2 Bloques hijos
class BloqueHierro extends Bloque {
    constructor() {
        super("Hierro", 5, "Mineral de hierro");
    }
    mensajeAlRomperse() {
        console.log("Se ha roto un bloque de hierro");
    }
}
class BloqueOro extends Bloque {
    constructor() {
        super("Oro", 7, "Mineral de oro");
    }
    mensajeAlRomperse() {
        console.log("Se ha roto un bloque de oro");
    }
}
class BloqueDiamante extends Bloque {
    constructor() {
        super("Diamante", 10, "Diamante");
    }
    mensajeAlRomperse() {
        console.log("Se ha roto un bloque de diamante");
    }
}
// 3 Pico
class Pico {
    constructor(material, poder) {
        this.material = material;
        this.poderDeMineria = poder;
    }
    minar(bloque) {
        if (this.poderDeMineria >= bloque.dureza) {
            bloque.mensajeAlRomperse();
            return bloque.romper();
        }
        else {
            console.log("El pico no tiene suficiente poder");
            return null;
        }
    }
}
// 4 Jugador
class Jugador {
    constructor(nombre, pico) {
        this.nombre = nombre;
        this.pico = pico;
        this.inventario = [];
    }
    minarBloque(bloque) {
        const recurso = this.pico.minar(bloque);
        if (recurso) {
            this.inventario.push(recurso);
            console.log("Recurso obtenido:", recurso);
        }
    }
    mostrarInventario() {
        console.log("Inventario:", this.inventario);
    }
}
//redline
const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
const bloques = [
    new BloqueHierro(),
    new BloqueOro(),
    new BloqueDiamante()
];
const picos = [
    new Pico("Piedra", 4),
    new Pico("Hierro", 7),
    new Pico("Diamante", 12)
];
rl.question("Ingrese su nombre: ", (nombre) => {
    console.log("Seleccione un pico:");
    console.log("1. Piedra");
    console.log("2. Hierro");
    console.log("3. Diamante");
    rl.question("Opcion: ", (opcionPico) => {
        const indexPico = parseInt(opcionPico, 10) - 1;
        const pico = picos[indexPico];
        if (!pico) {
            console.log("Opción de pico inválida. Debe ser 1, 2 o 3.");
            rl.close();
            return;
        }
        const jugador = new Jugador(nombre, pico);
        console.log("Seleccione un bloque:");
        console.log("1. Hierro");
        console.log("2. Oro");
        console.log("3. Diamante");
        rl.question("Opcion: ", (opcionBloque) => {
            const indexBloque = parseInt(opcionBloque, 10) - 1;
            const bloque = bloques[indexBloque];
            if (!bloque) {
                console.log("Opción de bloqueoe inválida. Debe ser 1, 2 o 3.");
                rl.close();
                return;
            }
            console.log("Intentando minar...");
            jugador.minarBloque(bloque);
            jugador.mostrarInventario();
            rl.close();
        });
    });
});
//# sourceMappingURL=index.js.map