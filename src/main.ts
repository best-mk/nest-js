// 从 Nest 核心包导入：用于创建应用实例的工厂函数
import { NestFactory } from '@nestjs/core';
// 从 Nest 通用包导入：全局校验管道，用于自动校验请求体（如 DTO）
import { ValidationPipe } from '@nestjs/common';
// 从 Swagger 包导入：用于生成 API 文档的配置与模块
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
// 导入根模块，整个应用从它开始组装
import { AppModule } from './app.module';

// 异步启动函数：Nest 应用的入口
async function bootstrap() {
  // 使用 NestFactory 根据根模块创建 Nest 应用实例（底层基于 Express）
  const app = await NestFactory.create(AppModule);

  // 注册全局校验管道：所有使用 class-validator 的 DTO 都会自动校验
  app.useGlobalPipes(
    new ValidationPipe({
      // whitelist: true —— 自动剔除 DTO 中未声明的属性，防止多余字段注入
      whitelist: true,
      // forbidNonWhitelisted: true —— 若请求体包含未声明属性则直接返回 400
      forbidNonWhitelisted: true,
      // transform: true —— 根据 DTO 类型自动转换查询参数、请求体（如 string -> number）
      transform: true,
      transformOptions: {
        // 允许隐式类型转换（如 query 里的 string 转成 DTO 里的 number）
        enableImplicitConversion: true,
      },
    }),
  );

  // 创建 Swagger 文档配置对象
  const config = new DocumentBuilder()
    .setTitle('待办事项 API') // 文档标题
    .setDescription('NestJS 待办事项模块 RESTful 接口说明') // 文档描述
    .setVersion('1.0') // API 版本
    .addTag('todos', '待办事项') // 为接口分组打标签
    .build(); // 生成最终配置
  // 根据当前 app 和配置生成 OpenAPI/Swagger 文档对象
  const document = SwaggerModule.createDocument(app, config);
  // 将文档挂载到路径 '/api-docs'，访问该路径可查看 Swagger UI
  SwaggerModule.setup('api-docs', app, document);

  // 监听 3000 端口，启动 HTTP 服务
  await app.listen(3000);
}

// 执行启动函数，启动应用
bootstrap();
