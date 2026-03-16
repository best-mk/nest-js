// 仅用于 Swagger 文档中“响应体”的展示，不参与校验
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class TodoResponseDto {
  @ApiProperty({ description: '待办 ID' })
  id: string;

  @ApiProperty({ description: '标题' })
  title: string;

  @ApiPropertyOptional({ description: '描述' })
  description?: string;

  @ApiProperty({ description: '是否已完成' })
  completed: boolean;

  @ApiProperty({ description: '创建时间', example: '2026-03-12T07:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ description: '更新时间', example: '2026-03-12T07:00:00.000Z' })
  updatedAt: Date;
}
