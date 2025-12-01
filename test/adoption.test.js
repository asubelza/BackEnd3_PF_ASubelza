// test/adoption.test.js
import request from "supertest";
import app from "../src/app.js";

// Mock del service que usa el router de adoption
// Ajustá la ruta al service real si es otra
jest.mock("../src/services/adoption.service.js");
import AdoptionService from "../src/services/adoption.service.js";

describe("Adoption Router - endpoints funcionales (con mocks)", () => {
  const api = request(app);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("GET /api/adoptions -> devuelve lista de adopciones", async () => {
    const mockList = [
      { _id: "1", pet: "Firulais", adopter: "Juan", status: "pending" },
      { _id: "2", pet: "Luna", adopter: "Ana", status: "approved" }
    ];
    AdoptionService.getAll.mockResolvedValue(mockList);

    const res = await api.get("/api/adoptions").expect(200).expect("Content-Type", /json/);

    expect(AdoptionService.getAll).toHaveBeenCalled();
    expect(res.body).toEqual(mockList);
  });

  test("GET /api/adoptions/:id -> devuelve adopción por id", async () => {
    const mockItem = { _id: "1", pet: "Firulais", adopter: "Juan", status: "pending" };
    AdoptionService.getById.mockResolvedValue(mockItem);

    const res = await api.get("/api/adoptions/1").expect(200);

    expect(AdoptionService.getById).toHaveBeenCalledWith("1");
    expect(res.body).toEqual(mockItem);
  });

  test("POST /api/adoptions -> crea adopción", async () => {
    const payload = { pet: "Axel", adopter: "Maria", status: "pending" };
    const created = { _id: "10", ...payload };
    AdoptionService.create.mockResolvedValue(created);

    const res = await api.post("/api/adoptions").send(payload).expect(201);

    expect(AdoptionService.create).toHaveBeenCalledWith(payload);
    expect(res.body).toEqual(created);
  });

  test("PUT /api/adoptions/:id -> actualiza adopción", async () => {
    const update = { status: "approved" };
    const updated = { _id: "1", pet: "Firulais", adopter: "Juan", ...update };
    AdoptionService.update.mockResolvedValue(updated);

    const res = await api.put("/api/adoptions/1").send(update).expect(200);

    expect(AdoptionService.update).toHaveBeenCalledWith("1", update);
    expect(res.body).toEqual(updated);
  });

  test("DELETE /api/adoptions/:id -> elimina adopción", async () => {
    AdoptionService.delete.mockResolvedValue({ deleted: true });

    const res = await api.delete("/api/adoptions/1").expect(200);

    expect(AdoptionService.delete).toHaveBeenCalledWith("1");
    expect(res.body).toEqual({ deleted: true });
  });

  // Caso de error: servicio lanza excepción -> middleware de error debe devolver 500
  test("GET /api/adoptions -> error del service => 500", async () => {
    AdoptionService.getAll.mockRejectedValue(new Error("DB fail"));

    const res = await api.get("/api/adoptions").expect(500);

    expect(AdoptionService.getAll).toHaveBeenCalled();
    expect(res.body).toHaveProperty("error");
  });
});
