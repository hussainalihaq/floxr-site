-- Adds one new table. Does not touch existing tables.
CREATE TABLE IF NOT EXISTS "SampleRequest" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "company" TEXT,
    "email" TEXT NOT NULL,
    "projectName" TEXT NOT NULL,
    "projectLink" TEXT,
    "message" TEXT,
    "fileKey" TEXT,
    "fileName" TEXT,
    "fileSize" BIGINT,
    "fileStatus" TEXT NOT NULL DEFAULT 'none',
    "emailedAt" TIMESTAMP(3),
    "ipHash" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SampleRequest_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "SampleRequest_ipHash_createdAt_idx" ON "SampleRequest"("ipHash", "createdAt");

-- Supabase exposes tables through its public API unless row level security is
-- on. With it on and no policies, only the server's own connection can read it.
ALTER TABLE "SampleRequest" ENABLE ROW LEVEL SECURITY;
