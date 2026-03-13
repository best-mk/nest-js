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

@ApiTags('todos')
@Controller('todos')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Post()
  @ApiOperation({ summary: '创建待办' })
  @ApiBody({ type: CreateTodoDto })
  @ApiResponse({ status: 201, description: '创建成功', type: TodoResponseDto })
  @ApiResponse({ status: 400, description: '请求体校验失败' })
  create(@Body() createTodoDto: CreateTodoDto) {
    return this.todoService.create(createTodoDto);
  }

  @Get()
  @ApiOperation({ summary: '获取待办列表' })
  @ApiResponse({ status: 200, description: '成功', type: [TodoResponseDto] })
  findAll() {
    return this.todoService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: '获取单个待办' })
  @ApiParam({ name: 'id', description: '待办 ID' })
  @ApiResponse({ status: 200, description: '成功', type: TodoResponseDto })
  @ApiResponse({ status: 404, description: '待办不存在' })
  findOne(@Param('id') id: string) {
    return this.todoService.findOne(id);
  }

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

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: '删除待办' })
  @ApiParam({ name: 'id', description: '待办 ID' })
  @ApiResponse({ status: 204, description: '删除成功' })
  @ApiResponse({ status: 404, description: '待办不存在' })
  remove(@Param('id') id: string) {
    this.todoService.remove(id);
  }
}
