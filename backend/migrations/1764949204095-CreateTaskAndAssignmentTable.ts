import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTaskAndAssignmentTable1764949204095 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
        CREATE TABLE "task" (
            "id" SERIAL PRIMARY KEY,
            "title" VARCHAR NOT NULL,
            "description" VARCHAR,
            "completed" BOOLEAN NOT NULL DEFAULT false,
            "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
            "updatedAt" TIMESTAMP NOT NULL DEFAULT now()
        )
    `);

        await queryRunner.query(`
        CREATE TABLE "assignment" (
            "id" SERIAL PRIMARY KEY,
            "completed" BOOLEAN NOT NULL DEFAULT false,
            "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
            "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
            "taskId" INTEGER,
            "userId" INTEGER
        )
    `);

        await queryRunner.query(`
        ALTER TABLE "assignment"
        ADD CONSTRAINT "FK_assignment_task"
        FOREIGN KEY ("taskId") REFERENCES "task"("id")
    `);

        await queryRunner.query(`
        ALTER TABLE "assignment"
        ADD CONSTRAINT "FK_assignment_user"
        FOREIGN KEY ("userId") REFERENCES "users"("id")
    `);
    }


    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "assignment" DROP CONSTRAINT "FK_assignment_user"`);
        await queryRunner.query(`ALTER TABLE "assignment" DROP CONSTRAINT "FK_assignment_task"`);
        await queryRunner.query(`DROP TABLE "assignment"`);
        await queryRunner.query(`DROP TABLE "task"`);
    }

}
