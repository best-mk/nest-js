// 从 Nest 通用包导入：@Module 装饰器，用于声明一个模块
import { Module } from '@nestjs/common';
// 导入待办功能模块，作为子模块被根模块引用
import { TodoModule } from './todo/todo.module';

// 使用 @Module 将当前类标记为 Nest 模块（根模块）
@Module({
  // imports：本模块依赖的其他模块列表，Nest 会加载这些模块并可用其导出的服务等
  imports: [TodoModule],
})
// 导出根模块类，供 main.ts 中的 NestFactory.create(AppModule) 使用
export class AppModule {}
