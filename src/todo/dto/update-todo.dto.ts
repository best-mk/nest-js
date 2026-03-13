import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsOptional,
  IsBoolean,
  MaxLength,
  MinLength,
} from 'class-validator';

export class UpdateTodoDto {
  @ApiPropertyOptional({ description: '标题', maxLength: 200 })
  @IsOptional()
  @IsString()
  @MinLength(1, { message: '标题不能为空' })
  @MaxLength(200, { message: '标题最多 200 个字符' })
  title?: string;

  @ApiPropertyOptional({ description: '描述', maxLength: 1000 })
  @IsOptional()
  @IsString()
  @MaxLength(1000, { message: '描述最多 1000 个字符' })
  description?: string;

  @ApiPropertyOptional({ description: '是否已完成' })
  @IsOptional()
  @IsBoolean()
  completed?: boolean;
}
