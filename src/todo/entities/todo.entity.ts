// 待办事项的领域模型（实体）接口
// 不依赖 Nest 或数据库，仅描述业务数据结构，本示例用内存 Map 存储

export interface Todo {
  // 唯一标识
  id: string;
  // 标题，必填
  title: string;
  // 描述，可选
  description?: string;
  // 是否已完成
  completed: boolean;
  // 创建时间
  createdAt: Date;
  // 最后更新时间
  updatedAt: Date;
}
