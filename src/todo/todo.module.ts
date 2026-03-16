// 从 Nest 通用包导入：@Module 装饰器
import { Module } from '@nestjs/common';
// 导入本模块的控制器：处理 HTTP 请求
import { TodoController } from './todo.controller';
// 导入本模块的服务：封装业务逻辑
import { TodoService } from './todo.service';

// 声明待办功能模块
@Module({
  // controllers：该模块下注册的控制器，负责路由与请求处理
  controllers: [TodoController],
  // providers：该模块的依赖注入提供者，Nest 会实例化并注入到需要的地方（如 Controller）
  providers: [TodoService],
  // exports：将 TodoService 导出，其他模块 import TodoModule 后可使用 TodoService
  exports: [TodoService],
})
export class TodoModule {}
