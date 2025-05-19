import {Alojamiento} from "../../src/models/entities/Alojamiento.js";

describe('Alojamiento', () => {
    let alojamiento;

    beforeEach(() => {
        alojamiento = new Alojamiento(
            { nombre: 'Juan' },
            'Cabaña en el bosque',
            'Una cabaña acogedora',
            100,
            'USD',
            '14:00',
            '11:00',
            { calle: 'Falsa 123' },
            4,
            ['Wifi', 'Parrilla'],
            ['foto1.jpg']
        );
    });

    test('Retorna true si el precio está dentro del rango', () => {
        expect(alojamiento.tuPrecioEstaDentroDe(80, 120)).toBe(true);
    });

    test('Retorna false si el precio no está dentro del rango', () => {
        expect(alojamiento.tuPrecioEstaDentroDe(101, 200)).toBe(false);
    });

    test('Verifica si tiene una característica específica', () => {
        expect(alojamiento.tenesCaracteristica('Wifi')).toBe(true);
        expect(alojamiento.tenesCaracteristica('Piscina')).toBe(false);
    });

    test('Verifica si se pueden alojar cierta cantidad de huéspedes', () => {
        expect(alojamiento.puedenAlojarse(3)).toBe(true);
        expect(alojamiento.puedenAlojarse(5)).toBe(false);
    });


});