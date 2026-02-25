const request = require("supertest");
const app = require("./index");

describe("App Routes", () => {
	test("GET / returns welcome message", async () => {
		const res = await request(app).get("/");
		expect(res.statusCode).toBe(200);
		expect(res.body).toHaveProperty("message");
		expect(res.body.message).toContain("Welcome");
	});

	test("GET /health returns healthy status", async () => {
		const res = await request(app).get("/health");
		expect(res.statusCode).toBe(200);
		expect(res.body).toHaveProperty("status", "healthy");
	});
});
