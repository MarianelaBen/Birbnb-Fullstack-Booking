import { ReservaService } from '../../src/services/ReservaService.js';
import { EstadoReserva } from '../../src/models/enums/EstadoReserva.js';
import { AlojamientoNotAvailableError } from '../../src/exceptions/alojamientoNotAvailable.js';
import { ReservaNotFoundError } from '../../src/exceptions/reservaNotFound.js';
import { jest } from "@jest/globals"
import { ReservaIsCancelled } from "../../src/exceptions/reservaExceptions.js";
import { Reserva } from '../../src/models/entities/Reserva.js';

describe('ReservaService', () => {
    let reservaService;
    let mockReservaRepository;
    let mockAlojamientoRepository;
    let mockNotificationRepository;
    let mockAlojamiento;
    let mockHuesped;
    let mockRangoFechas;

    beforeEach(() => {
        mockReservaRepository = {
            findById: jest.fn(),
            save: jest.fn(),
            update: jest.fn(),
            findAll: jest.fn(),
            findByIdPopulatedAlojamiento: jest.fn(),
        };
        mockAlojamientoRepository = {
            findById: jest.fn(),
            save: jest.fn(),
            update: jest.fn(),
            findAll: jest.fn(),
            findByIdPopulateReservas: jest.fn(),
        };
        mockNotificationRepository = {
            findAll: jest.fn(),
            findByPage: jest.fn(),
            findById: jest.fn(),
            save: jest.fn(),
            update: jest.fn(),
            countAll: jest.fn(),
            create: jest.fn(),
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

        reservaService = new ReservaService(mockReservaRepository, mockAlojamientoRepository, mockNotificationRepository);

    });

    describe('create', () => {
        it('Deberia lanzar error cuando el alojamiento no está disponible', async () => {
            mockAlojamiento.estasDisponibleEn.mockReturnValue(false);
            mockAlojamientoRepository.findByIdPopulateReservas.mockResolvedValue(mockAlojamiento);

            await expect(
                reservaService.create(mockHuesped, mockAlojamiento.id, mockRangoFechas)
            ).rejects.toThrow(AlojamientoNotAvailableError);
        });

        it('Deberia crear una reserva confirmada cuando el alojamiento está disponible', async () => {
            mockAlojamiento.estasDisponibleEn.mockReturnValue(true);
            mockAlojamientoRepository.findByIdPopulateReservas.mockResolvedValue(mockAlojamiento);
            mockReservaRepository.save.mockImplementation(async (reserva) => {
                reserva.id = 2;
                return reserva;
            });
            //Duda, no puedo pasar mockRangoFechas directamente?
            const resultado = await reservaService.create(mockHuesped, mockAlojamiento.id, { desde: mockRangoFechas.fechaInicio, hasta: mockRangoFechas.fechaFin });

            expect(mockAlojamiento.estasDisponibleEn).toHaveBeenCalledWith(mockRangoFechas);
            expect(resultado.huesped).toEqual(mockHuesped);
            expect(resultado).toEqual({
                id: 2,
                huesped: mockHuesped,
                alojamiento: mockAlojamiento.id,
                rangoFechas: {
                    fechaInicio: mockRangoFechas.fechaInicio,
                    fechaFin: mockRangoFechas.fechaFin
                },
                estado: EstadoReserva.PENDIENTE
            });
        });
    });

    describe('findById', () => {
        let mockUserId;
        let mockReserva;

        beforeEach(() => {
            mockUserId = 1;
            mockReserva = {
                id: 1,
                huespedReservador: {
                    equals: (otherId) => otherId === mockUserId
                },
                alojamiento: { id: 10 },
                rangoFechas: {
                    fechaInicio: new Date('2023-12-01'),
                    fechaFin: new Date('2023-12-10')
                },
                estado: EstadoReserva.CONFIRMADA
            };
        });
        it('Deberia devolver la reserva como DTO si existe', async () => {
            mockReservaRepository.findById.mockResolvedValue(mockReserva);
            const resultado = await reservaService.findById(1, mockUserId);
            //DUDA el DTO deberia mostrar el ID ?? arreglar fc de toDTO que no crea ningun DTO, solo devuelve.
            expect(resultado).toEqual({
                id: 1,
                huesped: mockReserva.huespedReservador,
                alojamiento: 10,
                rangoFechas: mockReserva.rangoFechas,
                estado: EstadoReserva.CONFIRMADA
            });
        });

        it('Deberia devolver null si la reserva no existe', async () => {
            mockReservaRepository.findById.mockResolvedValue(null);
            await expect(reservaService.findById(999, 1)).rejects.toThrow(ReservaNotFoundError); //999 (puede ser cualquiera que no exista)
        })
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

        it('Deberia devolver todas las reservas paginadas ignorando el parámetro user', async () => {
            const reservas = [
                { id: 1, huespedReservador: { id: 1 }, alojamiento: mockAlojamiento, rangoFechas: mockRangoFechas, estado: EstadoReserva.CONFIRMADA },
                { id: 2, huespedReservador: { id: 2 }, alojamiento: mockAlojamiento, rangoFechas: mockRangoFechas, estado: EstadoReserva.CONFIRMADA },
            ];

            mockReservaRepository.findAll.mockResolvedValue(reservas);

            const resultado = await reservaService.findAll({ user: 1 });

            expect(resultado.data.length).toBe(2);
            expect(resultado.data[0].huesped.id).toBe(1);
            expect(resultado.data[1].huesped.id).toBe(2);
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
            const mockReserva = new Reserva(1, mockAlojamiento, { fechaInicio: new Date(Date.now() + 1000000) })
            mockReserva.estado = "CONFIRMADA"

            mockReservaRepository.findById.mockResolvedValue(mockReserva);
            mockReservaRepository.save.mockResolvedValue(true);

            const resultado = await reservaService.delete(1);

            expect(mockReserva.estado).toBe(EstadoReserva.CANCELADA);
            expect(mockReservaRepository.save).toHaveBeenCalledWith(mockReserva);
            expect(resultado).toBe(true);
        });
    });

    describe('update', () => {

        const fechas = {
            desde: '2025-06-01',
            hasta: '2025-06-10'
        };
        const userId = {
            toString: () => 'mock-user-id',
            equals: (other) => other?.toString?.() === 'mock-user-id'
        };
        beforeEach(() => {
            jest.clearAllMocks();
        });

        it('Deberia lanzar error si la reserva no existe', async () => {
            mockReservaRepository.findByIdPopulatedAlojamiento.mockResolvedValue(null);
            await expect(reservaService.update(1, fechas, userId)).rejects.toThrow(ReservaNotFoundError);

        });

        it('Deberia lanzar ReservaIsCancelled si la reserva está cancelada', async () => {
            const reservaCancelada = {
                id: 1,
                estado: EstadoReserva.CANCELADA,
                huespedReservador: userId,
            };

            mockReservaRepository.findByIdPopulatedAlojamiento.mockResolvedValue(reservaCancelada);
            await expect(reservaService.update(1, fechas, userId)).rejects.toThrow(ReservaIsCancelled);

        });

        it('Deberia dar error si el alojamiento no está disponible en las nuevas fechas', async () => {
            const mockReserva = {
                id: 1,
                estado: EstadoReserva.CONFIRMADA,
                huespedReservador: userId,
                alojamiento: {
                    reservas: [
                        {
                            id: 2,
                            reservaValida: () => false
                        }
                    ]
                }
            };
            mockReservaRepository.findByIdPopulatedAlojamiento.mockResolvedValue(mockReserva);
            await expect(reservaService.update(1, fechas, userId)).rejects.toThrow(AlojamientoNotAvailableError);
        });

        it('Deberia actualizar las fechas si todo está bien', async () => {
            const mockReserva = {
                id: 1,
                estado: EstadoReserva.CONFIRMADA,
                rangoFechas: null,
                huespedReservador: userId,
                alojamiento: {
                    reservas: [
                        { id: 1, reservaValida: () => true }, { id: 2, reservaValida: () => true }]
                },
            };
            mockReservaRepository.findByIdPopulatedAlojamiento.mockResolvedValue(mockReserva);
            mockReservaRepository.save.mockResolvedValue(true);

            const resultado = await reservaService.update(1, fechas, userId);

            expect(resultado.id).toBe(1);
            //convierto el date que me devuelve "update" a un String, sino no los puedo comparar.
            expect(resultado.rangoFechas.fechaInicio.toISOString().slice(0, 10)).toBe(fechas.desde);
            expect(resultado.rangoFechas.fechaFin.toISOString().slice(0, 10)).toBe(fechas.hasta);

        });
    });

});