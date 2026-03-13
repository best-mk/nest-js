import { Injectable, NotFoundException } from '@nestjs/common';
import { Todo } from './entities/todo.entity';
import { CreateTodoDto } from './dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Injectable()
export class TodoService {
  private readonly todos: Map<string, Todo> = new Map();
  private idCounter = 0;

  findAll(): Todo[] {
    return Array.from(this.todos.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
    );
  }

  findOne(id: string): Todo {
    const todo = this.todos.get(id);
    if (!todo) {
      throw new NotFoundException(`待办 #${id} 不存在`);
    }
    return todo;
  }

  create(dto: CreateTodoDto): Todo {
    const id = String(++this.idCounter);
    const now = new Date();
    const todo: Todo = {
      id,
      title: dto.title,
      description: dto.description,
      completed: dto.completed ?? false,
      createdAt: now,
      updatedAt: now,
    };
    this.todos.set(id, todo);
    return todo;
  }

  update(id: string, dto: UpdateTodoDto): Todo {
    const todo = this.findOne(id);
    const updated: Todo = {
      ...todo,
      ...dto,
      id: todo.id,
      createdAt: todo.createdAt,
      updatedAt: new Date(),
    };
    this.todos.set(id, updated);
    return updated;
  }

  remove(id: string): void {
    if (!this.todos.has(id)) {
      throw new NotFoundException(`待办 #${id} 不存在`);
    }
    this.todos.delete(id);
  }
}
