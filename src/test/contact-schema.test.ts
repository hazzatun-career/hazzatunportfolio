import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";

describe("contact submission validation", () => {
  it("accepts a real message and normalizes visitor input", () => {
    expect(
      contactSchema.parse({ name: " Visitor ", email: "VISITOR@example.com", message: " Hello " }),
    ).toEqual({ name: "Visitor", email: "visitor@example.com", message: "Hello" });
  });
  it("rejects invalid email addresses", () => {
    expect(
      contactSchema.safeParse({ name: "Visitor", email: "invalid", message: "Hello" }).success,
    ).toBe(false);
  });
  it("rejects empty messages", () => {
    expect(
      contactSchema.safeParse({ name: "Visitor", email: "visitor@example.com", message: "  " })
        .success,
    ).toBe(false);
  });
});
