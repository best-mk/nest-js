// Swagger：用于在 API 文档中展示请求/响应字段说明
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
// class-validator：在 ValidationPipe 中用于校验请求体，校验失败自动返回 400
import {
  IsString,
  IsOptional,
  IsBoolean,
  MaxLength,
  MinLength,
} from 'class-validator';

// 创建待办时的请求体 DTO（Data Transfer Object），仅包含客户端可提交的字段
export class CreateTodoDto {
  // ApiProperty：在 Swagger 文档中标记为必填、有描述和示例
  @ApiProperty({ description: '标题', example: '写文档', maxLength: 200 })
  @IsString() // 必须是字符串
  @MinLength(1, { message: '标题不能为空' }) // 最少 1 个字符
  @MaxLength(200, { message: '标题最多 200 个字符' })
  title: string;

  // ApiPropertyOptional：在文档中标记为可选
  @ApiPropertyOptional({ description: '描述', maxLength: 1000 })
  @IsOptional() // 可选字段，不传则不校验下面规则
  @IsString()
  @MaxLength(1000, { message: '描述最多 1000 个字符' })
  description?: string;

  @ApiPropertyOptional({ description: '是否已完成', default: false })
  @IsOptional()
  @IsBoolean() // 必须是布尔值
  completed?: boolean;
}
