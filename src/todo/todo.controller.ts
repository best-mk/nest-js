// Nest 控制器与 HTTP 方法、参数装饰器
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
// Swagger 装饰器：为接口添加文档（标签、说明、参数、响应）
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { TodoService } from './todo.service';
import { CreateTodoDto, TodoResponseDto } from './dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

// 在 Swagger 中该控制器下所有接口归到 "todos" 标签
@ApiTags('todos')
// 路由前缀：该类下所有路由为 /todos/...
@Controller('todos')
export class TodoController {
  // 构造函数注入 TodoService，Nest 自动注入单例
  constructor(private readonly todoService: TodoService) {}

  // POST /todos —— 创建待办
  @Post()
  @ApiOperation({ summary: '创建待办' })
  @ApiBody({ type: CreateTodoDto }) // 文档中请求体类型
  @ApiResponse({ status: 201, description: '创建成功', type: TodoResponseDto })
  @ApiResponse({ status: 400, description: '请求体校验失败' })
  create(@Body() createTodoDto: CreateTodoDto) {
    return this.todoService.create(createTodoDto);
  }

  // GET /todos —— 获取全部待办列表
  @Get()
  @ApiOperation({ summary: '获取待办列表' })
  @ApiResponse({ status: 200, description: '成功', type: [TodoResponseDto] })
  findAll() {
    return this.todoService.findAll();
  }

  // GET /todos/:id —— 获取单个待办
  @Get(':id')
  @ApiOperation({ summary: '获取单个待办' })
  @ApiParam({ name: 'id', description: '待办 ID' })
  @ApiResponse({ status: 200, description: '成功', type: TodoResponseDto })
  @ApiResponse({ status: 404, description: '待办不存在' })
  findOne(@Param('id') id: string) {
    return this.todoService.findOne(id);
  }

  // PATCH /todos/:id —— 局部更新待办
  @Patch(':id')
  @ApiOperation({ summary: '更新待办' })
  @ApiParam({ name: 'id', description: '待办 ID' })
  @ApiBody({ type: UpdateTodoDto })
  @ApiResponse({ status: 200, description: '更新成功', type: TodoResponseDto })
  @ApiResponse({ status: 404, description: '待办不存在' })
  @ApiResponse({ status: 400, description: '请求体校验失败' })
  update(@Param('id') id: string, @Body() updateTodoDto: UpdateTodoDto) {
    return this.todoService.update(id, updateTodoDto);
  }

  // DELETE /todos/:id —— 删除待办，返回 204 无内容
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT) // 指定响应状态码为 204
  @ApiOperation({ summary: '删除待办' })
  @ApiParam({ name: 'id', description: '待办 ID' })
  @ApiResponse({ status: 204, description: '删除成功' })
  @ApiResponse({ status: 404, description: '待办不存在' })
  remove(@Param('id') id: string) {
    this.todoService.remove(id);
  }
}
