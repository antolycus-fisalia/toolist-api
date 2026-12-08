BEGIN;
SET LOCAL lock_timeout = '10s';
SET LOCAL statement_timeout = '60s';
LOCK TABLE "User" IN ACCESS EXCLUSIVE MODE;

DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = 'User' AND column_name = 'user') THEN
        IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = 'User' AND column_name = 'username') THEN
            RAISE EXCEPTION 'Both user and username exist; review the schema before continuing';
        END IF;
        ALTER TABLE "User" RENAME COLUMN "user" TO "username";
    END IF;

    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = 'User' AND column_name = 'password') THEN
        IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = 'User' AND column_name = 'passwordHash') THEN
            RAISE EXCEPTION 'Both password and passwordHash exist; review the schema before continuing';
        END IF;
        IF EXISTS (SELECT 1 FROM "User" WHERE "password" !~ '^\$(argon2(id|i|d)\$|2[aby]\$[0-9]{2}\$)') THEN
            RAISE EXCEPTION 'Unknown password encoding; prepare a password conversion or reset separately';
        END IF;
        ALTER TABLE "User" RENAME COLUMN "password" TO "passwordHash";
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = 'User' AND column_name = 'username')
       OR NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = 'User' AND column_name = 'passwordHash') THEN
        RAISE EXCEPTION 'Unsupported User schema';
    END IF;
END $$;

ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "createdAt" TIMESTAMP(3);
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "updatedAt" TIMESTAMP(3);
UPDATE "User" SET "createdAt" = CURRENT_TIMESTAMP WHERE "createdAt" IS NULL;
UPDATE "User" SET "updatedAt" = "createdAt" WHERE "updatedAt" IS NULL;
ALTER TABLE "User" ALTER COLUMN "createdAt" SET DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE "User" ALTER COLUMN "createdAt" SET NOT NULL;
ALTER TABLE "User" ALTER COLUMN "updatedAt" SET NOT NULL;
ALTER TABLE "User" ALTER COLUMN "updatedAt" DROP DEFAULT;

DO $$
BEGIN
    IF to_regclass('"User_user_key"') IS NOT NULL THEN
        IF to_regclass('"User_username_key"') IS NOT NULL THEN
            RAISE EXCEPTION 'Both username indexes exist; review before continuing';
        END IF;
        ALTER INDEX "User_user_key" RENAME TO "User_username_key";
    END IF;
END $$;
CREATE UNIQUE INDEX IF NOT EXISTS "User_username_key" ON "User"("username");

DO $$
BEGIN
    IF to_regclass('"TaskList"') IS NOT NULL OR to_regclass('"Task"') IS NOT NULL THEN
        RAISE EXCEPTION 'Task tables already exist. Use schema diff; this script is for a legacy auth-only database';
    END IF;
END $$;

CREATE TABLE "TaskList" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" UUID NOT NULL,
    CONSTRAINT "TaskList_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "TaskList_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
CREATE TABLE "Task" (
    "id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL DEFAULT '',
    "dueDate" TIMESTAMP(3),
    "dueHour" INTEGER,
    "dueMinute" INTEGER,
    "isPriority" BOOLEAN NOT NULL DEFAULT false,
    "isDone" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "taskListId" UUID NOT NULL,
    CONSTRAINT "Task_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Task_taskListId_fkey" FOREIGN KEY ("taskListId") REFERENCES "TaskList"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
CREATE INDEX "TaskList_userId_idx" ON "TaskList"("userId");
CREATE INDEX "Task_taskListId_isDone_dueDate_idx" ON "Task"("taskListId", "isDone", "dueDate");
COMMIT;
