require("dotenv").config();
const request = require("supertest");
process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
const prisma = require("../db/prisma");
let agent;
let saveRes;
let csrfToken;
const { app, server } = require("../app");

beforeAll(async () => {
  await prisma.task.deleteMany();
  await prisma.user.deleteMany();
  agent = request.agent(app);
});

afterAll(async () => {
  await new Promise((resolve) => server.close(resolve));
  await prisma.$disconnect();
});

describe("register a user", () => {
  let saveRes = null;
  it("46. it creates the user entry", async () => {
    const newUser = {
      name: "John Deere",
      email: "jdeere@example.com",
      password: "Pa$$word20",
    };
    saveRes = await agent
      .post("/api/users/register")
      .set("X-Recaptcha-Test", process.env.RECAPTCHA_BYPASS)
      .send(newUser);
    expect(saveRes.status).toBe(201);
  });

  it("47. registration returns an object with the expected name", () => {
    expect(saveRes.body.user.name).toBe("John Deere");
  });

  it("48. test that the returned object indludes a csrfToken", () => {
    expect(saveRes.body).toHaveProperty("csrfToken");
  });

  it("49. you can log in as the newly registered user", async () => {
    const userCreds = { email: "jdeere@example.com", password: "Pa$$word20" };
    saveRes = await agent.post("/api/users/logon").send(userCreds);
    csrfToken = saveRes.body.csrfToken;
    expect(saveRes.status).toBe(200);
  });

  it("50. verify you are logged in", async () => {
    saveRes = await agent.get("/api/tasks").send();
    expect(saveRes.status).not.toBe(401);
  });

  it("51. verify you can log out", async () => {
    saveRes = await agent
      .post("/api/users/logoff")
      .set("X-CSRF-TOKEN", csrfToken)
      .send();
    expect(saveRes.status).toBe(200);
  });

  it("52. make sure you are logged out", async () => {
    saveRes = await agent.get("/api/tasks").send();
    expect(saveRes.status).toBe(401);
  });
});
