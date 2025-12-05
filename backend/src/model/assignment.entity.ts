import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Task } from "./task.entity";
import { User } from "./user.entity";

@Entity()
export class Assignment {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Task, task => task.assignments)
    task!: Task;

    @ManyToOne(() => User)
    user!: User;

    @Column({ default: false })
    completed!: boolean;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}
