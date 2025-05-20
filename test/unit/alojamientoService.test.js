import {AlojamientoService} from "../../src/services/AlojamientoService.js";

import {jest} from "@jest/globals"

describe('AlojamientoService', () => {
    let alojamientoService;
    let alojamientoRepositoryMock;

    beforeEach(() => {
        // Mock del repositorio
        alojamientoRepositoryMock = {
            findByPage: jest.fn(),
            countAll: jest.fn(),
            findById: jest.fn(),
            save: jest.fn(),
        };

        alojamientoService = new AlojamientoService(alojamientoRepositoryMock);
    });

    function createMockAlojamiento({
            id = 1,
            nombre = 'Casa 1',
            ciudad = 'Buenos Aires',
            pais = 'Argentina',
            precio = 100,
            cantHuespedes = 4,
            caracteristicas = ['wifi', 'pileta'],
            } = {}) {
        return {
            id,
            nombre,
            precioPorNoche: precio,
            cantHuespedesMax: cantHuespedes,
            caracteristicas,
            direccion: {ciudad, pais},
            tuPrecioEstaDentroDe: jest.fn((min, max) => precio >= min && precio <= max),
            tenesCaracteristica: jest.fn((c) => caracteristicas.includes(c)),
            puedenAlojarse: jest.fn((n) => cantHuespedes >= n),
        };
    }

    describe('findAll', () => {
        it('Deberia retornar resultados sin filtros', async () => {
            const mockAlojamiento = createMockAlojamiento();
            const mockAlojamiento2 = createMockAlojamiento({nombre: 'Casa 2',precio: 50});
            alojamientoRepositoryMock.findByPage.mockResolvedValue([mockAlojamiento, mockAlojamiento2]);
            alojamientoRepositoryMock.countAll.mockResolvedValue(1);

            const resultado = await alojamientoService.findAll({});

            expect(resultado.list).toHaveLength(2);
            expect(resultado.list[0].nombre).toBe('Casa 1');
            expect(resultado.list[1].nombre).toBe('Casa 2');
            expect(resultado.page).toBe(1);
            expect(resultado.per_page).toBe(10);
            expect(resultado.total).toBe(1);
        });


        it('Filtrar por ubicación', async () => {
            const mockCumple = createMockAlojamiento({ciudad: 'Madrid', pais: 'España'});
            const mockNoCumple = createMockAlojamiento({nombre: 'CasaLisboa', ciudad: 'Lisboa', pais: 'Portugal'});

            alojamientoRepositoryMock.findByPage.mockResolvedValue([mockCumple, mockNoCumple]);
            alojamientoRepositoryMock.countAll.mockResolvedValue(2);

            const resultado = await alojamientoService.findAll({ubicacion: 'mad'});

            expect(resultado.list).toHaveLength(1);
            expect(resultado.list[0].direccion.ciudad).toBe('Madrid');
        });

        it('Filtrar por rango de precio', async () => {
            const barato = createMockAlojamiento({precio: 50});
            const caro = createMockAlojamiento({precio: 200});

            alojamientoRepositoryMock.findByPage.mockResolvedValue([barato, caro]);
            alojamientoRepositoryMock.countAll.mockResolvedValue(2);

            const resultado = await alojamientoService.findAll({
                precioMinimo: 30,
                precioMaximo: 100,
            });
            console.log(resultado);

            expect(resultado.list).toHaveLength(1);
            expect(resultado.list[0].precioPorNoche).toBe(50);
        });

        it('Filtrar por características especiales', async () => {
            const wifi = createMockAlojamiento({caracteristicas: ['wifi', 'tv']});
            const sinWifi = createMockAlojamiento({caracteristicas: ['pileta']});

            alojamientoRepositoryMock.findByPage.mockResolvedValue([wifi, sinWifi]);
            alojamientoRepositoryMock.countAll.mockResolvedValue(2);

            const resultado = await alojamientoService.findAll({
                caracteristicasEspeciales: ['wifi'],
            });

            expect(resultado.list).toHaveLength(1);
            expect(resultado.list[0].caracteristicas).toContain('wifi');
        });

        it('Filtrar por cantidad de huéspedes permitidos', async () => {
            const grande = createMockAlojamiento({cantHuespedes: 6});
            const chico = createMockAlojamiento({cantHuespedes: 2});

            alojamientoRepositoryMock.findByPage.mockResolvedValue([grande, chico]);
            alojamientoRepositoryMock.countAll.mockResolvedValue(2);

            const resultado = await alojamientoService.findAll({cantHuespedesPermitidos: 4});

            expect(resultado.list).toHaveLength(1);
            expect(resultado.list[0].cantHuespedesMax).toBeGreaterThanOrEqual(4);
        });
    });
        describe('findById', () => {
            it('Deberia retornar un alojamiento por id si existe', async () => {
                const mockAlojamiento = createMockAlojamiento();
                const mockAlojamientos = [{ id: 111, nombre: 'Casa Vieja' }, mockAlojamiento, { id: 200, nombre: 'Casa Nueva' },];
                alojamientoRepositoryMock.findById.mockImplementation(async (id) => {
                    return mockAlojamientos.find(r => r.id === id) || null;
                });

                const resultado = await alojamientoService.findById(1);
                console.log(resultado);
                expect(resultado).toEqual({
                    nombre: mockAlojamientos[1].nombre,
                    precioPorNoche: mockAlojamientos[1].precioPorNoche,
                    cantHuespedesMax: mockAlojamientos[1].cantHuespedesMax,
                    caracteristicas: mockAlojamientos[1].caracteristicas,
                    direccion: mockAlojamientos[1].direccion,
                });
                //nose si hace falta...
                const resultado2 = await alojamientoService.findById(111);
                expect(resultado2).toEqual({
                    nombre: mockAlojamientos[0].nombre,
                    precioPorNoche: mockAlojamientos[0].precioPorNoche,
                    cantHuespedesMax: mockAlojamientos[0].cantHuespedesMax,
                    caracteristicas: mockAlojamientos[0].caracteristicas,
                    direccion: mockAlojamientos[0].direccion,
                });

            });

            it('Deberia retornar null si el alojamiento no existe', async () => {
                alojamientoRepositoryMock.findById.mockResolvedValue(null);

                const resultado = await alojamientoService.findById(999);

                expect(alojamientoRepositoryMock.findById).toHaveBeenCalledWith(999);
                expect(resultado).toBeNull();
            });

        });
});




