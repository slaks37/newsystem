import { describe, it, expect, beforeAll } from "vitest";
import bcrypt from "bcryptjs";
import { initializeDatabase } from "@/lib/db/init";
import { getDatabase } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { ensureUserOrganization, requireProjectAccess } from "@/lib/auth/customer";
import { createPocProjectForOrg } from "@/lib/db/seed-builder";
import { generateId } from "@/lib/security/sanitize";

describe("Tenant Isolation (PostgreSQL / PGlite)", () => {
  beforeAll(async () => {
    await initializeDatabase();
  });

  it("strictly isolates projects between two distinct organizations", async () => {
    const db = getDatabase();
    const pw = await bcrypt.hash("test-password-123", 6);
    const userA = generateId("usr").slice(0, 36);
    const userB = generateId("usr").slice(0, 36);

    await db.insert(users).values([
      { id: userA, email: `${userA}@tenant-a.test`, passwordHash: pw, name: "Alice", role: "CUSTOMER" },
      { id: userB, email: `${userB}@tenant-b.test`, passwordHash: pw, name: "Bob", role: "CUSTOMER" },
    ]);

    const orgA = await ensureUserOrganization(userA, "Tenant A");
    const orgB = await ensureUserOrganization(userB, "Tenant B");

    const projectA = await createPocProjectForOrg(orgA.id, userA);

    const allowedA = await requireProjectAccess(projectA.id, orgA.id);
    const deniedB = await requireProjectAccess(projectA.id, orgB.id);

    expect(allowedA).not.toBeNull();
    expect(allowedA?.id).toBe(projectA.id);
    expect(deniedB).toBeNull();
  });
});
