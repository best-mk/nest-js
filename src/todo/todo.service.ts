// Injectable：标记该类可由 Nest 依赖注入容器管理，可被注入到 Controller 等
import { Injectable, NotFoundException } from '@nestjs/common';
// 待办实体类型
import { Todo } from './entities/todo.entity';
// 创建待办的 DTO
import { CreateTodoDto } from './dto';
// 更新待办的 DTO
import { UpdateTodoDto } from './dto/update-todo.dto';

@Injectable()
export class TodoService {
  // 使用 Map 在内存中存储待办，key 为 id（本示例未使用数据库）
  private readonly todos: Map<string, Todo> = new Map();
  // 自增 id 计数器，每创建一个待办 +1
  private idCounter = 0;

  // 查询所有待办，按创建时间倒序
  findAll(): Todo[] {
    return Array.from(this.todos.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
    );
  }

  // 根据 id 查询单个待办，不存在则抛出 404
  findOne(id: string): Todo {
    const todo = this.todos.get(id);
    if (!todo) {
      throw new NotFoundException(`待办 #${id} 不存在`);
    }
    return todo;
  }

  // 创建待办：生成 id、时间戳，写入 Map 并返回
  create(dto: CreateTodoDto): Todo {
    const id = String(++this.idCounter);
    const now = new Date();
    const todo: Todo = {
      id,
      title: dto.title,
      description: dto.description,
      completed: dto.completed ?? false, // 未传时默认为 false
      createdAt: now,
      updatedAt: now,
    };
    this.todos.set(id, todo);
    return todo;
  }

  // 更新待办：先 findOne 确保存在，再合并 dto 并保留 id、createdAt，更新 updatedAt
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

  // 删除待办：不存在则 404，存在则从 Map 中删除
  remove(id: string): void {
    if (!this.todos.has(id)) {
      throw new NotFoundException(`待办 #${id} 不存在`);
    }
    this.todos.delete(id);
  }
}
