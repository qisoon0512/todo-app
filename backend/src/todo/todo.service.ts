import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTodoInput, UpdateTodoInput } from './dto/todo.types';

@Injectable()
export class TodoService {
  constructor(private readonly prisma: PrismaService) {}

  private serialize(todo: {
    id: number;
    title: string;
    completed: boolean;
    createdAt: Date;
  }) {
    return { ...todo, createdAt: todo.createdAt.toISOString() };
  }

  async findAll() {
    const todos = await this.prisma.todo.findMany({ orderBy: { id: 'asc' } });
    return todos.map((t) => this.serialize(t));
  }

  async findOne(id: number) {
    const todo = await this.prisma.todo.findUnique({ where: { id } });
    if (!todo) throw new NotFoundException(`Todo #${id} not found`);
    return this.serialize(todo);
  }

  async create(input: CreateTodoInput) {
    const todo = await this.prisma.todo.create({
      data: { title: input.title },
    });
    return this.serialize(todo);
  }

  async update(id: number, input: UpdateTodoInput) {
    await this.findOne(id); // throws 404 if missing
    const todo = await this.prisma.todo.update({ where: { id }, data: input });
    return this.serialize(todo);
  }

  async remove(id: number) {
    const todo = await this.findOne(id);
    await this.prisma.todo.delete({ where: { id } });
    return todo;
  }
}
