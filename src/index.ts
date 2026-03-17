// 1. Clase Bloque
abstract class Bloque {
    tipoBloque: string;
    dureza: number;
    recursoQueEntrega: string;

    constructor(tipo: string, dureza: number, recurso: string) {
        this.tipoBloque = tipo;
        this.dureza = dureza;
        this.recursoQueEntrega = recurso;
    }

    romper(): string {
        return this.recursoQueEntrega;
    }

    abstract mensajeAlRomperse(): void;
}

// 2 Bloques hijos
class BloqueHierro extends Bloque {
    constructor() {
        super("Hierro", 5, "Mineral de hierro");
    }
    mensajeAlRomperse(): void {
        console.log("Se ha roto un bloque de hierro");
    }
}

class BloqueOro extends Bloque {
    constructor() {
        super("Oro", 7, "Mineral de oro");
    }
    mensajeAlRomperse(): void {
        console.log("Se ha roto un bloque de oro");
    }
}

class BloqueDiamante extends Bloque {
    constructor() {
        super("Diamante", 10, "Diamante");
    }
    mensajeAlRomperse(): void {
        console.log("Se ha roto un bloque de diamante");
    }
}

// 3 Pico
class Pico {
    material: string;
    poderDeMineria: number;

    constructor(material: string, poder: number) {
        this.material = material;
        this.poderDeMineria = poder;
    }

    minar(bloque: Bloque): string | null {
        if (this.poderDeMineria >= bloque.dureza) {
            bloque.mensajeAlRomperse();
            return bloque.romper();
        } else {
            console.log("El pico no tiene suficiente poder");
            return null;
        }
    }
}

// 4 Jugador
class Jugador {
    nombre: string;
    pico: Pico;
    inventario: string[];

    constructor(nombre: string, pico: Pico) {
        this.nombre = nombre;
        this.pico = pico;
        this.inventario = [];
    }

    minarBloque(bloque: Bloque) {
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
import * as readline from "readline";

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

rl.question("Ingrese su nombre: ", (nombre: string) => {

    console.log("Seleccione un pico:");
    console.log("1. Piedra");
    console.log("2. Hierro");
    console.log("3. Diamante");

    rl.question("Opcion: ", (opcionPico: string) => {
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

        rl.question("Opcion: ", (opcionBloque: string) => {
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