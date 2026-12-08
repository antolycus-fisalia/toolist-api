DROP INDEX "User_user_key";

ALTER TABLE "User" DROP COLUMN "user",
ADD COLUMN     "username" TEXT NOT NULL;

CREATE UNIQUE INDEX "User_username_key" ON "User"("username");
