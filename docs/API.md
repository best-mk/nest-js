# 待办事项 API 接口文档

基础地址：`http://localhost:3000`

在线文档（需先启动服务）：**http://localhost:3000/api-docs**（Swagger UI）

---

## 待办 (todos)

### 创建待办

- **POST** `/todos`
- **Content-Type**: `application/json`
- **请求体**:

| 字段        | 类型    | 必填 | 说明                    |
| ----------- | ------- | ---- | ----------------------- |
| title       | string  | 是   | 标题，1–200 字符        |
| description | string  | 否   | 描述，最多 1000 字符    |
| completed   | boolean | 否   | 是否已完成，默认 false  |

- **响应**: `201` 返回创建的待办对象

---

### 获取待办列表

- **GET** `/todos`
- **响应**: `200` 返回待办数组，按创建时间倒序

---

### 获取单个待办

- **GET** `/todos/:id`
- **路径参数**: `id` — 待办 ID
- **响应**: `200` 返回待办对象；`404` 待办不存在

---

### 更新待办

- **PATCH** `/todos/:id`
- **路径参数**: `id` — 待办 ID
- **Content-Type**: `application/json`
- **请求体**（均为可选）:

| 字段        | 类型    | 说明                 |
| ----------- | ------- | -------------------- |
| title       | string  | 标题，1–200 字符     |
| description | string  | 描述，最多 1000 字符 |
| completed   | boolean | 是否已完成           |

- **响应**: `200` 返回更新后的待办对象；`404` 待办不存在

---

### 删除待办

- **DELETE** `/todos/:id`
- **路径参数**: `id` — 待办 ID
- **响应**: `204 No Content`；`404` 待办不存在

---

## 响应数据结构（待办对象）

```json
{
  "id": "string",
  "title": "string",
  "description": "string | undefined",
  "completed": false,
  "createdAt": "2026-03-12T00:00:00.000Z",
  "updatedAt": "2026-03-12T00:00:00.000Z"
}
```

## 错误响应（4xx）

- **400 Bad Request**：请求体校验失败，返回 `message`、`error`、`statusCode`
- **404 Not Found**：资源不存在，返回同上
