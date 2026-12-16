import { afterEach, expect, test, mock } from "bun:test";
import { handleEnquiry } from "./enquiry.server";

const originalFetch = globalThis.fetch;
const originalEnv = {
  key: process.env.RESEND_API_KEY,
  from: process.env.ENQUIRY_FROM,
  to: process.env.ENQUIRY_TO,
};

afterEach(() => {
  globalThis.fetch = originalFetch;
  for (const [name, value] of Object.entries({
    RESEND_API_KEY: originalEnv.key,
    ENQUIRY_FROM: originalEnv.from,
    ENQUIRY_TO: originalEnv.to,
  })) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
});

test("appointment emails default to the clinic sender and Gmail recipient", async () => {
  process.env.RESEND_API_KEY = "test-only-not-a-real-key";
  delete process.env.ENQUIRY_FROM;
  delete process.env.ENQUIRY_TO;
  const send = mock(async (_input, init) => {
    const email = JSON.parse(String(init?.body));
    expect(email.from).toBe("The Skin Clinic <contact@theskinclinic.org.in>");
    expect(email.to).toEqual(["theskinclinic30@gmail.com"]);
    expect(email.reply_to).toBe("patient@example.com");
    expect(email.text).toContain("Phone: 09620123030\nEmail: patient@example.com");
    expect(email.text).not.toContain("WhatsApp:");
    expect(email.text).not.toContain("wa.me/");
    return Response.json({ id: "test-email" });
  });
  globalThis.fetch = send;
  const response = await handleEnquiry(new Request("http://localhost:8080/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "http://localhost:8080" },
    body: JSON.stringify({ name: "Test Patient", phone: "09620123030", email: "patient@example.com" }),
  }));
  expect(send).toHaveBeenCalledTimes(1);
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ sent: true });
});