import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const trialMigration = readFileSync("drizzle/migrations/0038_trial_30_days.sql", "utf8");
const signupMigration = readFileSync("drizzle/migrations/0033_buyer_library_claims.sql", "utf8");

describe("Essai des nouvelles boutiques", () => {
  it("fixe la valeur par défaut côté base à exactement 30 jours", () => {
    expect(trialMigration).toMatch(/ALTER TABLE public\.organizations ALTER COLUMN trial_ends_at SET DEFAULT \(now\(\) \+ interval '30 days'\);/);
  });

  it("laisse la création de boutique utiliser cette valeur sans date imposée", () => {
    const columns = signupMigration.match(/INSERT INTO public\.organizations\s*\(([^)]+)\)/)?.[1];
    expect(columns?.split(",").map((column) => column.trim())).toEqual(["id", "owner_id"]);
  });

  it("ne modifie aucune ligne existante ni les paiements", () => {
    const statements = trialMigration.split(";").map((statement) => statement.trim()).filter(Boolean);
    expect(statements).toHaveLength(2);
    expect(statements[0]).toMatch(/^ALTER TABLE public\.organizations ALTER COLUMN trial_ends_at SET DEFAULT /);
    expect(statements[1]).toMatch(/^COMMENT ON COLUMN public\.organizations\.trial_ends_at IS /);
    expect(trialMigration).not.toMatch(/\b(?:UPDATE|DELETE|INSERT|DROP|subscription_active|subscription_ends_at|payment_checkouts)\b/i);
  });
});