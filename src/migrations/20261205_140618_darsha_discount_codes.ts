import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "discount_codes" (
    "id" serial PRIMARY KEY NOT NULL,
    "code" varchar NOT NULL,
    "percentage" numeric NOT NULL,
    "active" boolean DEFAULT true,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "discount_codes_id" integer;
  CREATE UNIQUE INDEX "discount_codes_code_idx" ON "discount_codes" USING btree ("code");
  CREATE INDEX "discount_codes_updated_at_idx" ON "discount_codes" USING btree ("updated_at");
  CREATE INDEX "discount_codes_created_at_idx" ON "discount_codes" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_discount_codes_fk" FOREIGN KEY ("discount_codes_id") REFERENCES "public"."discount_codes"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_discount_codes_id_idx" ON "payload_locked_documents_rels" USING btree ("discount_codes_id");
  CREATE INDEX "checkout_attempts_discount_code_idx" ON "checkout_attempts" ((snapshot->'discount'->>'code'))
    WHERE reservation IN ('held', 'consumed') AND snapshot->'discount'->>'code' IS NOT NULL;
  INSERT INTO "discount_codes" ("code", "percentage", "active") VALUES ('BIENVENIDA10', 10, true);`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  DROP INDEX "checkout_attempts_discount_code_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "discount_codes_id";
  DROP TABLE "discount_codes";`)
}
