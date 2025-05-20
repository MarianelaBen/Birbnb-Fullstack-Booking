/*import { ReservaService } from '../../src/services/ReservaService.js';
import { EstadoReserva } from '../../src/models/enums/EstadoReserva.js';
import { AlojamientoNotAvailableError } from '../../src/exceptions/alojamientoNotAvailable.js';
import { ReservaNotFoundError } from '../../src/exceptions/reservaNotFound.js';
import { jest } from "@jest/globals"

describe('ReservaService', () => {
    let reservaService;
    let mockReservaRepository;
    let mockAlojamiento;
    let mockHuesped;
    let mockRangoFechas;

    beforeEach(() => {
        mockReservaRepository = {
            findById: jest.fn(),
            save: jest.fn(),
            update: jest.fn(),
            findAll: jest.fn(),
        };

        mockAlojamiento = {
            id: 1,
            estasDisponibleEn: jest.fn(),
            reservas: [],
            reservaValida: jest.fn().mockReturnValue(true),
            getPrecioPorNoche: jest.fn().mockReturnValue(100),
        };

        mockHuesped = {
            id: 1,
            nombre: 'Juan Perez'
        };

        mockRangoFechas = {
            fechaInicio: new Date('2023-12-01'),
            fechaFin: new Date('2023-12-10')
        };

        reservaService = new ReservaService(mockReservaRepository);
    });

    describe('create', () => {
        it('Deberia lanzar error cuando el alojamiento no está disponible', async () => {
            mockAlojamiento.estasDisponibleEn.mockReturnValue(false);

            await expect(
                reservaService.create(mockHuesped, mockAlojamiento, mockRangoFechas)
            ).rejects.toThrow(AlojamientoNotAvailableError);
        });

        it('Deberia crear una reserva confirmada cuando el alojamiento está disponible', async () => {
            mockAlojamiento.estasDisponibleEn.mockReturnValue(true);
            mockReservaRepository.save.mockImplementation(async (reserva) => {
                reserva.id = 2;
                return reserva;
            });
            const resultado = await reservaService.create(mockHuesped, mockAlojamiento, mockRangoFechas);
            expect(mockAlojamiento.estasDisponibleEn).toHaveBeenCalledWith(mockRangoFechas);
            expect(mockAlojamiento.reservas.length).toBe(1);
            expect(resultado).toEqual({
                id: 2,
                huesped: mockHuesped,
                alojamiento: mockAlojamiento,
                rangoFechas: mockRangoFechas,
                estado: EstadoReserva.CONFIRMADA
            });
        });
    });

    describe('findById', () => {
        const reservas = [
            { id: 1, huesped: { id: 1 }, alojamiento: {}, rangoFechas: {}, estado: EstadoReserva.PENDIENTE },
            { id: 2, huesped: { id: 2 }, alojamiento: {}, rangoFechas: {}, estado: EstadoReserva.PENDIENTE  }
        ];
        //DUDA
        it('Deberia devolver la reserva como DTO si existe', async () => {
            mockReservaRepository.findById.mockImplementation(async (id) => {
                return reservas.find(r => r.id === id) || null;
            });

            const resultado = await reservaService.findById(1);
            expect(resultado).toEqual({
                id: 1,
                huesped: { id: 1 },
                alojamiento: {},
                rangoFechas: {},
                estado: EstadoReserva.PENDIENTE,
            })
        });

        it('Deberia devolver null si la reserva no existe', async () => {
            mockReservaRepository.findById.mockResolvedValue(null);

            const resultado = await reservaService.findById(1);
            expect(resultado).toBeNull();
        });
    });

    describe('findAll', () => {
        it('Deberia devolver todas las reservas paginadas', async () => {
            //Creo un monton de reservas
            const reservas = Array.from({ length: 25 }).map((_, i) => ({
                id: i + 1,
                huesped: { id: 1 },
                alojamiento: mockAlojamiento,
                rangoFechas: mockRangoFechas,
                estado: EstadoReserva.CONFIRMADA,
            }));

            mockReservaRepository.findAll.mockResolvedValue(reservas);

            const resultado = await reservaService.findAll({ page: 2, limit: 10 });

            expect(resultado.data.length).toBe(10);
            expect(resultado.page).toBe(2);
            expect(resultado.total).toBe(25);
            expect(resultado.total_pages).toBe(3);
        });

        it('Deberia filtrar por usuario si se pasa user como param', async () => {
            const reservas = [
                { id: 1, huesped: { id: 1 }, alojamiento: mockAlojamiento, rangoFechas: mockRangoFechas, estado: EstadoReserva.CONFIRMADA },
                { id: 2, huesped: { id: 2 }, alojamiento: mockAlojamiento, rangoFechas: mockRangoFechas, estado: EstadoReserva.CONFIRMADA },
            ];

            mockReservaRepository.findAll.mockResolvedValue(reservas);

            const resultado = await reservaService.findAll({ user: 1 });

            expect(resultado.data.length).toBe(1);
            expect(resultado.data[0].huesped.id).toBe(1);
        });
    });

    describe('delete', () => {
        it('Deberia devolver "reserva_inexistente" si no se encuentra', async () => {
            mockReservaRepository.findById.mockResolvedValue(null);

            const resultado = await reservaService.delete(1);
            expect(resultado).toBe('reserva_inexistente');
        });

        it('Deberia devolver "reserva_iniciada" si ya empezó', async () => {
            const mockReserva = {
                id: 1,
                rangoFechas: { fechaInicio: new Date(Date.now() - 1000000) },
            };
            mockReservaRepository.findById.mockResolvedValue(mockReserva);

            const resultado = await reservaService.delete(1);
            expect(resultado).toBe('reserva_iniciada');
        })

        it('Deberia cancelar la reserva si todavía no empezó', async () => {
            const mockReserva = {
                id: 1,
                rangoFechas: { fechaInicio: new Date(Date.now() + 1000000) },
                estado: EstadoReserva.CONFIRMADA,
            };

            mockReservaRepository.findById.mockResolvedValue(mockReserva);
            mockReservaRepository.update.mockResolvedValue(true);

            const resultado = await reservaService.delete(1);
            expect(mockReserva.estado).toBe(EstadoReserva.CANCELADA);
            expect(mockReservaRepository.update).toHaveBeenCalledWith(mockReserva);
            expect(resultado).toBe(true);
        });
    });

    describe('update', () => {
        it('Deberia lanzar error si la reserva no existe', async () => {
            mockReservaRepository.findById.mockResolvedValue(null);

            await expect(reservaService.update(1, mockRangoFechas))
                .rejects
                .toThrow(ReservaNotFoundError);
        });

        it('Deberia devolver false si la reserva está cancelada', async () => {
            const mockReserva = {
                id: 1,
                estado: EstadoReserva.CANCELADA,
            };

            mockReservaRepository.findById.mockResolvedValue(mockReserva);

            const resultado = await reservaService.update(1, mockRangoFechas);
            expect(resultado).toBe(false);
        });

        it('Deberia dar error si el alojamiento no está disponible en las nuevas fechas', async () => {
            const mockReserva = {
                id: 1,
                estado: EstadoReserva.CONFIRMADA,
                alojamiento: {
                    reservas: [{ id: 2, reservaValida: () => false }],
                }
            };

            mockReservaRepository.findById.mockResolvedValue(mockReserva);

            await expect(reservaService.update(1, mockRangoFechas))
                .rejects
                .toThrow(AlojamientoNotAvailableError);
        });

        it('Deberia actualizar las fechas si todo está bien', async () => {
            const mockReserva = {
                id: 1,
                estado: EstadoReserva.CONFIRMADA,
                rangoFechas: null,
                alojamiento: {
                    reservas: [{ id: 1 }, { id: 2, reservaValida: () => true }],
                }
            };

            mockReservaRepository.findById.mockResolvedValue(mockReserva);
            mockReservaRepository.update.mockResolvedValue(true);

            const resultado = await reservaService.update(1, mockRangoFechas);
            expect(mockReserva.rangoFechas).toBe(mockRangoFechas);
            expect(resultado).toEqual(expect.objectContaining({
                id: 1,
                rangoFechas: mockRangoFechas
            }));
        });
    });

});*/