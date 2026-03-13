import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsOptional,
  IsBoolean,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateTodoDto {
  @ApiProperty({ description: '标题', example: '写文档', maxLength: 200 })
  @IsString()
  @MinLength(1, { message: '标题不能为空' })
  @MaxLength(200, { message: '标题最多 200 个字符' })
  title: string;

  @ApiPropertyOptional({ description: '描述', maxLength: 1000 })
  @IsOptional()
  @IsString()
  @MaxLength(1000, { message: '描述最多 1000 个字符' })
  description?: string;

  @ApiPropertyOptional({ description: '是否已完成', default: false })
  @IsOptional()
  @IsBoolean()
  completed?: boolean;
}
