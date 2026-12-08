import type * as runtime from "@prisma/client/runtime/client"
import type * as $Enums from "../enums.ts"
import type * as Prisma from "../internal/prismaNamespace.ts"

export type TaskModel = runtime.Types.Result.DefaultSelection<Prisma.$TaskPayload>

export type AggregateTask = {
  _count: TaskCountAggregateOutputType | null
  _avg: TaskAvgAggregateOutputType | null
  _sum: TaskSumAggregateOutputType | null
  _min: TaskMinAggregateOutputType | null
  _max: TaskMaxAggregateOutputType | null
}

export type TaskAvgAggregateOutputType = {
  dueHour: number | null
  dueMinute: number | null
}

export type TaskSumAggregateOutputType = {
  dueHour: number | null
  dueMinute: number | null
}

export type TaskMinAggregateOutputType = {
  id: string | null
  title: string | null
  description: string | null
  dueDate: Date | null
  dueHour: number | null
  dueMinute: number | null
  isPriority: boolean | null
  isDone: boolean | null
  createdAt: Date | null
  updatedAt: Date | null
  taskListId: string | null
}

export type TaskMaxAggregateOutputType = {
  id: string | null
  title: string | null
  description: string | null
  dueDate: Date | null
  dueHour: number | null
  dueMinute: number | null
  isPriority: boolean | null
  isDone: boolean | null
  createdAt: Date | null
  updatedAt: Date | null
  taskListId: string | null
}

export type TaskCountAggregateOutputType = {
  id: number
  title: number
  description: number
  dueDate: number
  dueHour: number
  dueMinute: number
  isPriority: number
  isDone: number
  createdAt: number
  updatedAt: number
  taskListId: number
  _all: number
}

export type TaskAvgAggregateInputType = {
  dueHour?: true
  dueMinute?: true
}

export type TaskSumAggregateInputType = {
  dueHour?: true
  dueMinute?: true
}

export type TaskMinAggregateInputType = {
  id?: true
  title?: true
  description?: true
  dueDate?: true
  dueHour?: true
  dueMinute?: true
  isPriority?: true
  isDone?: true
  createdAt?: true
  updatedAt?: true
  taskListId?: true
}

export type TaskMaxAggregateInputType = {
  id?: true
  title?: true
  description?: true
  dueDate?: true
  dueHour?: true
  dueMinute?: true
  isPriority?: true
  isDone?: true
  createdAt?: true
  updatedAt?: true
  taskListId?: true
}

export type TaskCountAggregateInputType = {
  id?: true
  title?: true
  description?: true
  dueDate?: true
  dueHour?: true
  dueMinute?: true
  isPriority?: true
  isDone?: true
  createdAt?: true
  updatedAt?: true
  taskListId?: true
  _all?: true
}

export type TaskAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {

  where?: Prisma.TaskWhereInput

  orderBy?: Prisma.TaskOrderByWithRelationInput | Prisma.TaskOrderByWithRelationInput[]

  cursor?: Prisma.TaskWhereUniqueInput

  take?: number

  skip?: number

  _count?: true | TaskCountAggregateInputType

  _avg?: TaskAvgAggregateInputType

  _sum?: TaskSumAggregateInputType

  _min?: TaskMinAggregateInputType

  _max?: TaskMaxAggregateInputType
}

export type GetTaskAggregateType<T extends TaskAggregateArgs> = {
      [P in keyof T & keyof AggregateTask]: P extends '_count' | 'count'
    ? T[P] extends true
      ? number
      : Prisma.GetScalarType<T[P], AggregateTask[P]>
    : Prisma.GetScalarType<T[P], AggregateTask[P]>
}

export type TaskGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  where?: Prisma.TaskWhereInput
  orderBy?: Prisma.TaskOrderByWithAggregationInput | Prisma.TaskOrderByWithAggregationInput[]
  by: Prisma.TaskScalarFieldEnum[] | Prisma.TaskScalarFieldEnum
  having?: Prisma.TaskScalarWhereWithAggregatesInput
  take?: number
  skip?: number
  _count?: TaskCountAggregateInputType | true
  _avg?: TaskAvgAggregateInputType
  _sum?: TaskSumAggregateInputType
  _min?: TaskMinAggregateInputType
  _max?: TaskMaxAggregateInputType
}

export type TaskGroupByOutputType = {
  id: string
  title: string
  description: string
  dueDate: Date | null
  dueHour: number | null
  dueMinute: number | null
  isPriority: boolean
  isDone: boolean
  createdAt: Date
  updatedAt: Date
  taskListId: string
  _count: TaskCountAggregateOutputType | null
  _avg: TaskAvgAggregateOutputType | null
  _sum: TaskSumAggregateOutputType | null
  _min: TaskMinAggregateOutputType | null
  _max: TaskMaxAggregateOutputType | null
}

export type GetTaskGroupByPayload<T extends TaskGroupByArgs> = Prisma.PrismaPromise<
  Array<
    Prisma.PickEnumerable<TaskGroupByOutputType, T['by']> &
      {
        [P in ((keyof T) & (keyof TaskGroupByOutputType))]: P extends '_count'
          ? T[P] extends boolean
            ? number
            : Prisma.GetScalarType<T[P], TaskGroupByOutputType[P]>
          : Prisma.GetScalarType<T[P], TaskGroupByOutputType[P]>
      }
    >
  >

export type TaskWhereInput = {
  AND?: Prisma.TaskWhereInput | Prisma.TaskWhereInput[]
  OR?: Prisma.TaskWhereInput[]
  NOT?: Prisma.TaskWhereInput | Prisma.TaskWhereInput[]
  id?: Prisma.UuidFilter<"Task"> | string
  title?: Prisma.StringFilter<"Task"> | string
  description?: Prisma.StringFilter<"Task"> | string
  dueDate?: Prisma.DateTimeNullableFilter<"Task"> | Date | string | null
  dueHour?: Prisma.IntNullableFilter<"Task"> | number | null
  dueMinute?: Prisma.IntNullableFilter<"Task"> | number | null
  isPriority?: Prisma.BoolFilter<"Task"> | boolean
  isDone?: Prisma.BoolFilter<"Task"> | boolean
  createdAt?: Prisma.DateTimeFilter<"Task"> | Date | string
  updatedAt?: Prisma.DateTimeFilter<"Task"> | Date | string
  taskListId?: Prisma.UuidFilter<"Task"> | string
  taskList?: Prisma.XOR<Prisma.TaskListScalarRelationFilter, Prisma.TaskListWhereInput>
}

export type TaskOrderByWithRelationInput = {
  id?: Prisma.SortOrder
  title?: Prisma.SortOrder
  description?: Prisma.SortOrder
  dueDate?: Prisma.SortOrderInput | Prisma.SortOrder
  dueHour?: Prisma.SortOrderInput | Prisma.SortOrder
  dueMinute?: Prisma.SortOrderInput | Prisma.SortOrder
  isPriority?: Prisma.SortOrder
  isDone?: Prisma.SortOrder
  createdAt?: Prisma.SortOrder
  updatedAt?: Prisma.SortOrder
  taskListId?: Prisma.SortOrder
  taskList?: Prisma.TaskListOrderByWithRelationInput
}

export type TaskWhereUniqueInput = Prisma.AtLeast<{
  id?: string
  AND?: Prisma.TaskWhereInput | Prisma.TaskWhereInput[]
  OR?: Prisma.TaskWhereInput[]
  NOT?: Prisma.TaskWhereInput | Prisma.TaskWhereInput[]
  title?: Prisma.StringFilter<"Task"> | string
  description?: Prisma.StringFilter<"Task"> | string
  dueDate?: Prisma.DateTimeNullableFilter<"Task"> | Date | string | null
  dueHour?: Prisma.IntNullableFilter<"Task"> | number | null
  dueMinute?: Prisma.IntNullableFilter<"Task"> | number | null
  isPriority?: Prisma.BoolFilter<"Task"> | boolean
  isDone?: Prisma.BoolFilter<"Task"> | boolean
  createdAt?: Prisma.DateTimeFilter<"Task"> | Date | string
  updatedAt?: Prisma.DateTimeFilter<"Task"> | Date | string
  taskListId?: Prisma.UuidFilter<"Task"> | string
  taskList?: Prisma.XOR<Prisma.TaskListScalarRelationFilter, Prisma.TaskListWhereInput>
}, "id">

export type TaskOrderByWithAggregationInput = {
  id?: Prisma.SortOrder
  title?: Prisma.SortOrder
  description?: Prisma.SortOrder
  dueDate?: Prisma.SortOrderInput | Prisma.SortOrder
  dueHour?: Prisma.SortOrderInput | Prisma.SortOrder
  dueMinute?: Prisma.SortOrderInput | Prisma.SortOrder
  isPriority?: Prisma.SortOrder
  isDone?: Prisma.SortOrder
  createdAt?: Prisma.SortOrder
  updatedAt?: Prisma.SortOrder
  taskListId?: Prisma.SortOrder
  _count?: Prisma.TaskCountOrderByAggregateInput
  _avg?: Prisma.TaskAvgOrderByAggregateInput
  _max?: Prisma.TaskMaxOrderByAggregateInput
  _min?: Prisma.TaskMinOrderByAggregateInput
  _sum?: Prisma.TaskSumOrderByAggregateInput
}

export type TaskScalarWhereWithAggregatesInput = {
  AND?: Prisma.TaskScalarWhereWithAggregatesInput | Prisma.TaskScalarWhereWithAggregatesInput[]
  OR?: Prisma.TaskScalarWhereWithAggregatesInput[]
  NOT?: Prisma.TaskScalarWhereWithAggregatesInput | Prisma.TaskScalarWhereWithAggregatesInput[]
  id?: Prisma.UuidWithAggregatesFilter<"Task"> | string
  title?: Prisma.StringWithAggregatesFilter<"Task"> | string
  description?: Prisma.StringWithAggregatesFilter<"Task"> | string
  dueDate?: Prisma.DateTimeNullableWithAggregatesFilter<"Task"> | Date | string | null
  dueHour?: Prisma.IntNullableWithAggregatesFilter<"Task"> | number | null
  dueMinute?: Prisma.IntNullableWithAggregatesFilter<"Task"> | number | null
  isPriority?: Prisma.BoolWithAggregatesFilter<"Task"> | boolean
  isDone?: Prisma.BoolWithAggregatesFilter<"Task"> | boolean
  createdAt?: Prisma.DateTimeWithAggregatesFilter<"Task"> | Date | string
  updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Task"> | Date | string
  taskListId?: Prisma.UuidWithAggregatesFilter<"Task"> | string
}

export type TaskCreateInput = {
  id?: string
  title: string
  description?: string
  dueDate?: Date | string | null
  dueHour?: number | null
  dueMinute?: number | null
  isPriority?: boolean
  isDone?: boolean
  createdAt?: Date | string
  updatedAt?: Date | string
  taskList: Prisma.TaskListCreateNestedOneWithoutTasksInput
}

export type TaskUncheckedCreateInput = {
  id?: string
  title: string
  description?: string
  dueDate?: Date | string | null
  dueHour?: number | null
  dueMinute?: number | null
  isPriority?: boolean
  isDone?: boolean
  createdAt?: Date | string
  updatedAt?: Date | string
  taskListId: string
}

export type TaskUpdateInput = {
  id?: Prisma.StringFieldUpdateOperationsInput | string
  title?: Prisma.StringFieldUpdateOperationsInput | string
  description?: Prisma.StringFieldUpdateOperationsInput | string
  dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  dueHour?: Prisma.NullableIntFieldUpdateOperationsInput | number | null
  dueMinute?: Prisma.NullableIntFieldUpdateOperationsInput | number | null
  isPriority?: Prisma.BoolFieldUpdateOperationsInput | boolean
  isDone?: Prisma.BoolFieldUpdateOperationsInput | boolean
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  taskList?: Prisma.TaskListUpdateOneRequiredWithoutTasksNestedInput
}

export type TaskUncheckedUpdateInput = {
  id?: Prisma.StringFieldUpdateOperationsInput | string
  title?: Prisma.StringFieldUpdateOperationsInput | string
  description?: Prisma.StringFieldUpdateOperationsInput | string
  dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  dueHour?: Prisma.NullableIntFieldUpdateOperationsInput | number | null
  dueMinute?: Prisma.NullableIntFieldUpdateOperationsInput | number | null
  isPriority?: Prisma.BoolFieldUpdateOperationsInput | boolean
  isDone?: Prisma.BoolFieldUpdateOperationsInput | boolean
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  taskListId?: Prisma.StringFieldUpdateOperationsInput | string
}

export type TaskCreateManyInput = {
  id?: string
  title: string
  description?: string
  dueDate?: Date | string | null
  dueHour?: number | null
  dueMinute?: number | null
  isPriority?: boolean
  isDone?: boolean
  createdAt?: Date | string
  updatedAt?: Date | string
  taskListId: string
}

export type TaskUpdateManyMutationInput = {
  id?: Prisma.StringFieldUpdateOperationsInput | string
  title?: Prisma.StringFieldUpdateOperationsInput | string
  description?: Prisma.StringFieldUpdateOperationsInput | string
  dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  dueHour?: Prisma.NullableIntFieldUpdateOperationsInput | number | null
  dueMinute?: Prisma.NullableIntFieldUpdateOperationsInput | number | null
  isPriority?: Prisma.BoolFieldUpdateOperationsInput | boolean
  isDone?: Prisma.BoolFieldUpdateOperationsInput | boolean
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
}

export type TaskUncheckedUpdateManyInput = {
  id?: Prisma.StringFieldUpdateOperationsInput | string
  title?: Prisma.StringFieldUpdateOperationsInput | string
  description?: Prisma.StringFieldUpdateOperationsInput | string
  dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  dueHour?: Prisma.NullableIntFieldUpdateOperationsInput | number | null
  dueMinute?: Prisma.NullableIntFieldUpdateOperationsInput | number | null
  isPriority?: Prisma.BoolFieldUpdateOperationsInput | boolean
  isDone?: Prisma.BoolFieldUpdateOperationsInput | boolean
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  taskListId?: Prisma.StringFieldUpdateOperationsInput | string
}

export type TaskListRelationFilter = {
  every?: Prisma.TaskWhereInput
  some?: Prisma.TaskWhereInput
  none?: Prisma.TaskWhereInput
}

export type TaskOrderByRelationAggregateInput = {
  _count?: Prisma.SortOrder
}

export type TaskCountOrderByAggregateInput = {
  id?: Prisma.SortOrder
  title?: Prisma.SortOrder
  description?: Prisma.SortOrder
  dueDate?: Prisma.SortOrder
  dueHour?: Prisma.SortOrder
  dueMinute?: Prisma.SortOrder
  isPriority?: Prisma.SortOrder
  isDone?: Prisma.SortOrder
  createdAt?: Prisma.SortOrder
  updatedAt?: Prisma.SortOrder
  taskListId?: Prisma.SortOrder
}

export type TaskAvgOrderByAggregateInput = {
  dueHour?: Prisma.SortOrder
  dueMinute?: Prisma.SortOrder
}

export type TaskMaxOrderByAggregateInput = {
  id?: Prisma.SortOrder
  title?: Prisma.SortOrder
  description?: Prisma.SortOrder
  dueDate?: Prisma.SortOrder
  dueHour?: Prisma.SortOrder
  dueMinute?: Prisma.SortOrder
  isPriority?: Prisma.SortOrder
  isDone?: Prisma.SortOrder
  createdAt?: Prisma.SortOrder
  updatedAt?: Prisma.SortOrder
  taskListId?: Prisma.SortOrder
}

export type TaskMinOrderByAggregateInput = {
  id?: Prisma.SortOrder
  title?: Prisma.SortOrder
  description?: Prisma.SortOrder
  dueDate?: Prisma.SortOrder
  dueHour?: Prisma.SortOrder
  dueMinute?: Prisma.SortOrder
  isPriority?: Prisma.SortOrder
  isDone?: Prisma.SortOrder
  createdAt?: Prisma.SortOrder
  updatedAt?: Prisma.SortOrder
  taskListId?: Prisma.SortOrder
}

export type TaskSumOrderByAggregateInput = {
  dueHour?: Prisma.SortOrder
  dueMinute?: Prisma.SortOrder
}

export type TaskCreateNestedManyWithoutTaskListInput = {
  create?: Prisma.XOR<Prisma.TaskCreateWithoutTaskListInput, Prisma.TaskUncheckedCreateWithoutTaskListInput> | Prisma.TaskCreateWithoutTaskListInput[] | Prisma.TaskUncheckedCreateWithoutTaskListInput[]
  connectOrCreate?: Prisma.TaskCreateOrConnectWithoutTaskListInput | Prisma.TaskCreateOrConnectWithoutTaskListInput[]
  createMany?: Prisma.TaskCreateManyTaskListInputEnvelope
  connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[]
}

export type TaskUncheckedCreateNestedManyWithoutTaskListInput = {
  create?: Prisma.XOR<Prisma.TaskCreateWithoutTaskListInput, Prisma.TaskUncheckedCreateWithoutTaskListInput> | Prisma.TaskCreateWithoutTaskListInput[] | Prisma.TaskUncheckedCreateWithoutTaskListInput[]
  connectOrCreate?: Prisma.TaskCreateOrConnectWithoutTaskListInput | Prisma.TaskCreateOrConnectWithoutTaskListInput[]
  createMany?: Prisma.TaskCreateManyTaskListInputEnvelope
  connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[]
}

export type TaskUpdateManyWithoutTaskListNestedInput = {
  create?: Prisma.XOR<Prisma.TaskCreateWithoutTaskListInput, Prisma.TaskUncheckedCreateWithoutTaskListInput> | Prisma.TaskCreateWithoutTaskListInput[] | Prisma.TaskUncheckedCreateWithoutTaskListInput[]
  connectOrCreate?: Prisma.TaskCreateOrConnectWithoutTaskListInput | Prisma.TaskCreateOrConnectWithoutTaskListInput[]
  upsert?: Prisma.TaskUpsertWithWhereUniqueWithoutTaskListInput | Prisma.TaskUpsertWithWhereUniqueWithoutTaskListInput[]
  createMany?: Prisma.TaskCreateManyTaskListInputEnvelope
  set?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[]
  disconnect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[]
  delete?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[]
  connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[]
  update?: Prisma.TaskUpdateWithWhereUniqueWithoutTaskListInput | Prisma.TaskUpdateWithWhereUniqueWithoutTaskListInput[]
  updateMany?: Prisma.TaskUpdateManyWithWhereWithoutTaskListInput | Prisma.TaskUpdateManyWithWhereWithoutTaskListInput[]
  deleteMany?: Prisma.TaskScalarWhereInput | Prisma.TaskScalarWhereInput[]
}

export type TaskUncheckedUpdateManyWithoutTaskListNestedInput = {
  create?: Prisma.XOR<Prisma.TaskCreateWithoutTaskListInput, Prisma.TaskUncheckedCreateWithoutTaskListInput> | Prisma.TaskCreateWithoutTaskListInput[] | Prisma.TaskUncheckedCreateWithoutTaskListInput[]
  connectOrCreate?: Prisma.TaskCreateOrConnectWithoutTaskListInput | Prisma.TaskCreateOrConnectWithoutTaskListInput[]
  upsert?: Prisma.TaskUpsertWithWhereUniqueWithoutTaskListInput | Prisma.TaskUpsertWithWhereUniqueWithoutTaskListInput[]
  createMany?: Prisma.TaskCreateManyTaskListInputEnvelope
  set?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[]
  disconnect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[]
  delete?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[]
  connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[]
  update?: Prisma.TaskUpdateWithWhereUniqueWithoutTaskListInput | Prisma.TaskUpdateWithWhereUniqueWithoutTaskListInput[]
  updateMany?: Prisma.TaskUpdateManyWithWhereWithoutTaskListInput | Prisma.TaskUpdateManyWithWhereWithoutTaskListInput[]
  deleteMany?: Prisma.TaskScalarWhereInput | Prisma.TaskScalarWhereInput[]
}

export type NullableDateTimeFieldUpdateOperationsInput = {
  set?: Date | string | null
}

export type NullableIntFieldUpdateOperationsInput = {
  set?: number | null
  increment?: number
  decrement?: number
  multiply?: number
  divide?: number
}

export type BoolFieldUpdateOperationsInput = {
  set?: boolean
}

export type TaskCreateWithoutTaskListInput = {
  id?: string
  title: string
  description?: string
  dueDate?: Date | string | null
  dueHour?: number | null
  dueMinute?: number | null
  isPriority?: boolean
  isDone?: boolean
  createdAt?: Date | string
  updatedAt?: Date | string
}

export type TaskUncheckedCreateWithoutTaskListInput = {
  id?: string
  title: string
  description?: string
  dueDate?: Date | string | null
  dueHour?: number | null
  dueMinute?: number | null
  isPriority?: boolean
  isDone?: boolean
  createdAt?: Date | string
  updatedAt?: Date | string
}

export type TaskCreateOrConnectWithoutTaskListInput = {
  where: Prisma.TaskWhereUniqueInput
  create: Prisma.XOR<Prisma.TaskCreateWithoutTaskListInput, Prisma.TaskUncheckedCreateWithoutTaskListInput>
}

export type TaskCreateManyTaskListInputEnvelope = {
  data: Prisma.TaskCreateManyTaskListInput | Prisma.TaskCreateManyTaskListInput[]
  skipDuplicates?: boolean
}

export type TaskUpsertWithWhereUniqueWithoutTaskListInput = {
  where: Prisma.TaskWhereUniqueInput
  update: Prisma.XOR<Prisma.TaskUpdateWithoutTaskListInput, Prisma.TaskUncheckedUpdateWithoutTaskListInput>
  create: Prisma.XOR<Prisma.TaskCreateWithoutTaskListInput, Prisma.TaskUncheckedCreateWithoutTaskListInput>
}

export type TaskUpdateWithWhereUniqueWithoutTaskListInput = {
  where: Prisma.TaskWhereUniqueInput
  data: Prisma.XOR<Prisma.TaskUpdateWithoutTaskListInput, Prisma.TaskUncheckedUpdateWithoutTaskListInput>
}

export type TaskUpdateManyWithWhereWithoutTaskListInput = {
  where: Prisma.TaskScalarWhereInput
  data: Prisma.XOR<Prisma.TaskUpdateManyMutationInput, Prisma.TaskUncheckedUpdateManyWithoutTaskListInput>
}

export type TaskScalarWhereInput = {
  AND?: Prisma.TaskScalarWhereInput | Prisma.TaskScalarWhereInput[]
  OR?: Prisma.TaskScalarWhereInput[]
  NOT?: Prisma.TaskScalarWhereInput | Prisma.TaskScalarWhereInput[]
  id?: Prisma.UuidFilter<"Task"> | string
  title?: Prisma.StringFilter<"Task"> | string
  description?: Prisma.StringFilter<"Task"> | string
  dueDate?: Prisma.DateTimeNullableFilter<"Task"> | Date | string | null
  dueHour?: Prisma.IntNullableFilter<"Task"> | number | null
  dueMinute?: Prisma.IntNullableFilter<"Task"> | number | null
  isPriority?: Prisma.BoolFilter<"Task"> | boolean
  isDone?: Prisma.BoolFilter<"Task"> | boolean
  createdAt?: Prisma.DateTimeFilter<"Task"> | Date | string
  updatedAt?: Prisma.DateTimeFilter<"Task"> | Date | string
  taskListId?: Prisma.UuidFilter<"Task"> | string
}

export type TaskCreateManyTaskListInput = {
  id?: string
  title: string
  description?: string
  dueDate?: Date | string | null
  dueHour?: number | null
  dueMinute?: number | null
  isPriority?: boolean
  isDone?: boolean
  createdAt?: Date | string
  updatedAt?: Date | string
}

export type TaskUpdateWithoutTaskListInput = {
  id?: Prisma.StringFieldUpdateOperationsInput | string
  title?: Prisma.StringFieldUpdateOperationsInput | string
  description?: Prisma.StringFieldUpdateOperationsInput | string
  dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  dueHour?: Prisma.NullableIntFieldUpdateOperationsInput | number | null
  dueMinute?: Prisma.NullableIntFieldUpdateOperationsInput | number | null
  isPriority?: Prisma.BoolFieldUpdateOperationsInput | boolean
  isDone?: Prisma.BoolFieldUpdateOperationsInput | boolean
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
}

export type TaskUncheckedUpdateWithoutTaskListInput = {
  id?: Prisma.StringFieldUpdateOperationsInput | string
  title?: Prisma.StringFieldUpdateOperationsInput | string
  description?: Prisma.StringFieldUpdateOperationsInput | string
  dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  dueHour?: Prisma.NullableIntFieldUpdateOperationsInput | number | null
  dueMinute?: Prisma.NullableIntFieldUpdateOperationsInput | number | null
  isPriority?: Prisma.BoolFieldUpdateOperationsInput | boolean
  isDone?: Prisma.BoolFieldUpdateOperationsInput | boolean
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
}

export type TaskUncheckedUpdateManyWithoutTaskListInput = {
  id?: Prisma.StringFieldUpdateOperationsInput | string
  title?: Prisma.StringFieldUpdateOperationsInput | string
  description?: Prisma.StringFieldUpdateOperationsInput | string
  dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  dueHour?: Prisma.NullableIntFieldUpdateOperationsInput | number | null
  dueMinute?: Prisma.NullableIntFieldUpdateOperationsInput | number | null
  isPriority?: Prisma.BoolFieldUpdateOperationsInput | boolean
  isDone?: Prisma.BoolFieldUpdateOperationsInput | boolean
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
}

export type TaskSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id?: boolean
  title?: boolean
  description?: boolean
  dueDate?: boolean
  dueHour?: boolean
  dueMinute?: boolean
  isPriority?: boolean
  isDone?: boolean
  createdAt?: boolean
  updatedAt?: boolean
  taskListId?: boolean
  taskList?: boolean | Prisma.TaskListDefaultArgs<ExtArgs>
}, ExtArgs["result"]["task"]>

export type TaskSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id?: boolean
  title?: boolean
  description?: boolean
  dueDate?: boolean
  dueHour?: boolean
  dueMinute?: boolean
  isPriority?: boolean
  isDone?: boolean
  createdAt?: boolean
  updatedAt?: boolean
  taskListId?: boolean
  taskList?: boolean | Prisma.TaskListDefaultArgs<ExtArgs>
}, ExtArgs["result"]["task"]>

export type TaskSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id?: boolean
  title?: boolean
  description?: boolean
  dueDate?: boolean
  dueHour?: boolean
  dueMinute?: boolean
  isPriority?: boolean
  isDone?: boolean
  createdAt?: boolean
  updatedAt?: boolean
  taskListId?: boolean
  taskList?: boolean | Prisma.TaskListDefaultArgs<ExtArgs>
}, ExtArgs["result"]["task"]>

export type TaskSelectScalar = {
  id?: boolean
  title?: boolean
  description?: boolean
  dueDate?: boolean
  dueHour?: boolean
  dueMinute?: boolean
  isPriority?: boolean
  isDone?: boolean
  createdAt?: boolean
  updatedAt?: boolean
  taskListId?: boolean
}

export type TaskOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "title" | "description" | "dueDate" | "dueHour" | "dueMinute" | "isPriority" | "isDone" | "createdAt" | "updatedAt" | "taskListId", ExtArgs["result"]["task"]>
export type TaskInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  taskList?: boolean | Prisma.TaskListDefaultArgs<ExtArgs>
}
export type TaskIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  taskList?: boolean | Prisma.TaskListDefaultArgs<ExtArgs>
}
export type TaskIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  taskList?: boolean | Prisma.TaskListDefaultArgs<ExtArgs>
}

export type $TaskPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  name: "Task"
  objects: {
    taskList: Prisma.$TaskListPayload<ExtArgs>
  }
  scalars: runtime.Types.Extensions.GetPayloadResult<{
    id: string
    title: string
    description: string
    dueDate: Date | null
    dueHour: number | null
    dueMinute: number | null
    isPriority: boolean
    isDone: boolean
    createdAt: Date
    updatedAt: Date
    taskListId: string
  }, ExtArgs["result"]["task"]>
  composites: {}
}

export type TaskGetPayload<S extends boolean | null | undefined | TaskDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$TaskPayload, S>

export type TaskCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> =
  Omit<TaskFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: TaskCountAggregateInputType | true
  }

export interface TaskDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Task'], meta: { name: 'Task' } }

  findUnique<T extends TaskFindUniqueArgs>(args: Prisma.SelectSubset<T, TaskFindUniqueArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

  findUniqueOrThrow<T extends TaskFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, TaskFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

  findFirst<T extends TaskFindFirstArgs>(args?: Prisma.SelectSubset<T, TaskFindFirstArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

  findFirstOrThrow<T extends TaskFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, TaskFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

  findMany<T extends TaskFindManyArgs>(args?: Prisma.SelectSubset<T, TaskFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

  create<T extends TaskCreateArgs>(args: Prisma.SelectSubset<T, TaskCreateArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

  createMany<T extends TaskCreateManyArgs>(args?: Prisma.SelectSubset<T, TaskCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

  createManyAndReturn<T extends TaskCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, TaskCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

  delete<T extends TaskDeleteArgs>(args: Prisma.SelectSubset<T, TaskDeleteArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

  update<T extends TaskUpdateArgs>(args: Prisma.SelectSubset<T, TaskUpdateArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

  deleteMany<T extends TaskDeleteManyArgs>(args?: Prisma.SelectSubset<T, TaskDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

  updateMany<T extends TaskUpdateManyArgs>(args: Prisma.SelectSubset<T, TaskUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

  updateManyAndReturn<T extends TaskUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, TaskUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

  upsert<T extends TaskUpsertArgs>(args: Prisma.SelectSubset<T, TaskUpsertArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

  count<T extends TaskCountArgs>(
    args?: Prisma.Subset<T, TaskCountArgs>,
  ): Prisma.PrismaPromise<
    T extends runtime.Types.Utils.Record<'select', any>
      ? T['select'] extends true
        ? number
        : Prisma.GetScalarType<T['select'], TaskCountAggregateOutputType>
      : number
  >

  aggregate<T extends TaskAggregateArgs>(args: Prisma.Subset<T, TaskAggregateArgs>): Prisma.PrismaPromise<GetTaskAggregateType<T>>

  groupBy<
    T extends TaskGroupByArgs,
    HasSelectOrTake extends Prisma.Or<
      Prisma.Extends<'skip', Prisma.Keys<T>>,
      Prisma.Extends<'take', Prisma.Keys<T>>
    >,
    OrderByArg extends Prisma.True extends HasSelectOrTake
      ? { orderBy: TaskGroupByArgs['orderBy'] }
      : { orderBy?: TaskGroupByArgs['orderBy'] },
    OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>,
    ByFields extends Prisma.MaybeTupleToUnion<T['by']>,
    ByValid extends Prisma.Has<ByFields, OrderFields>,
    HavingFields extends Prisma.GetHavingFields<T['having']>,
    HavingValid extends Prisma.Has<ByFields, HavingFields>,
    ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False,
    InputErrors extends ByEmpty extends Prisma.True
    ? `Error: "by" must not be empty.`
    : HavingValid extends Prisma.False
    ? {
        [P in HavingFields]: P extends ByFields
          ? never
          : P extends string
          ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
          : [
              Error,
              'Field ',
              P,
              ` in "having" needs to be provided in "by"`,
            ]
      }[HavingFields]
    : 'take' extends Prisma.Keys<T>
    ? 'orderBy' extends Prisma.Keys<T>
      ? ByValid extends Prisma.True
        ? {}
        : {
            [P in OrderFields]: P extends ByFields
              ? never
              : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
          }[OrderFields]
      : 'Error: If you provide "take", you also need to provide "orderBy"'
    : 'skip' extends Prisma.Keys<T>
    ? 'orderBy' extends Prisma.Keys<T>
      ? ByValid extends Prisma.True
        ? {}
        : {
            [P in OrderFields]: P extends ByFields
              ? never
              : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
          }[OrderFields]
      : 'Error: If you provide "skip", you also need to provide "orderBy"'
    : ByValid extends Prisma.True
    ? {}
    : {
        [P in OrderFields]: P extends ByFields
          ? never
          : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
      }[OrderFields]
  >(args: Prisma.SubsetIntersection<T, TaskGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTaskGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>

readonly fields: TaskFieldRefs;
}

export interface Prisma__TaskClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
  readonly [Symbol.toStringTag]: "PrismaPromise"
  taskList<T extends Prisma.TaskListDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TaskListDefaultArgs<ExtArgs>>): Prisma.Prisma__TaskListClient<runtime.Types.Result.GetResult<Prisma.$TaskListPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>

  then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>

  catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>

  finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>
}

export interface TaskFieldRefs {
  readonly id: Prisma.FieldRef<"Task", 'String'>
  readonly title: Prisma.FieldRef<"Task", 'String'>
  readonly description: Prisma.FieldRef<"Task", 'String'>
  readonly dueDate: Prisma.FieldRef<"Task", 'DateTime'>
  readonly dueHour: Prisma.FieldRef<"Task", 'Int'>
  readonly dueMinute: Prisma.FieldRef<"Task", 'Int'>
  readonly isPriority: Prisma.FieldRef<"Task", 'Boolean'>
  readonly isDone: Prisma.FieldRef<"Task", 'Boolean'>
  readonly createdAt: Prisma.FieldRef<"Task", 'DateTime'>
  readonly updatedAt: Prisma.FieldRef<"Task", 'DateTime'>
  readonly taskListId: Prisma.FieldRef<"Task", 'String'>
}

export type TaskFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {

  select?: Prisma.TaskSelect<ExtArgs> | null

  omit?: Prisma.TaskOmit<ExtArgs> | null

  include?: Prisma.TaskInclude<ExtArgs> | null

  where: Prisma.TaskWhereUniqueInput
}

export type TaskFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {

  select?: Prisma.TaskSelect<ExtArgs> | null

  omit?: Prisma.TaskOmit<ExtArgs> | null

  include?: Prisma.TaskInclude<ExtArgs> | null

  where: Prisma.TaskWhereUniqueInput
}

export type TaskFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {

  select?: Prisma.TaskSelect<ExtArgs> | null

  omit?: Prisma.TaskOmit<ExtArgs> | null

  include?: Prisma.TaskInclude<ExtArgs> | null

  where?: Prisma.TaskWhereInput

  orderBy?: Prisma.TaskOrderByWithRelationInput | Prisma.TaskOrderByWithRelationInput[]

  cursor?: Prisma.TaskWhereUniqueInput

  take?: number

  skip?: number

  distinct?: Prisma.TaskScalarFieldEnum | Prisma.TaskScalarFieldEnum[]
}

export type TaskFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {

  select?: Prisma.TaskSelect<ExtArgs> | null

  omit?: Prisma.TaskOmit<ExtArgs> | null

  include?: Prisma.TaskInclude<ExtArgs> | null

  where?: Prisma.TaskWhereInput

  orderBy?: Prisma.TaskOrderByWithRelationInput | Prisma.TaskOrderByWithRelationInput[]

  cursor?: Prisma.TaskWhereUniqueInput

  take?: number

  skip?: number

  distinct?: Prisma.TaskScalarFieldEnum | Prisma.TaskScalarFieldEnum[]
}

export type TaskFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {

  select?: Prisma.TaskSelect<ExtArgs> | null

  omit?: Prisma.TaskOmit<ExtArgs> | null

  include?: Prisma.TaskInclude<ExtArgs> | null

  where?: Prisma.TaskWhereInput

  orderBy?: Prisma.TaskOrderByWithRelationInput | Prisma.TaskOrderByWithRelationInput[]

  cursor?: Prisma.TaskWhereUniqueInput

  take?: number

  skip?: number

  distinct?: Prisma.TaskScalarFieldEnum | Prisma.TaskScalarFieldEnum[]
}

export type TaskCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {

  select?: Prisma.TaskSelect<ExtArgs> | null

  omit?: Prisma.TaskOmit<ExtArgs> | null

  include?: Prisma.TaskInclude<ExtArgs> | null

  data: Prisma.XOR<Prisma.TaskCreateInput, Prisma.TaskUncheckedCreateInput>
}

export type TaskCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {

  data: Prisma.TaskCreateManyInput | Prisma.TaskCreateManyInput[]
  skipDuplicates?: boolean
}

export type TaskCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {

  select?: Prisma.TaskSelectCreateManyAndReturn<ExtArgs> | null

  omit?: Prisma.TaskOmit<ExtArgs> | null

  data: Prisma.TaskCreateManyInput | Prisma.TaskCreateManyInput[]
  skipDuplicates?: boolean

  include?: Prisma.TaskIncludeCreateManyAndReturn<ExtArgs> | null
}

export type TaskUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {

  select?: Prisma.TaskSelect<ExtArgs> | null

  omit?: Prisma.TaskOmit<ExtArgs> | null

  include?: Prisma.TaskInclude<ExtArgs> | null

  data: Prisma.XOR<Prisma.TaskUpdateInput, Prisma.TaskUncheckedUpdateInput>

  where: Prisma.TaskWhereUniqueInput
}

export type TaskUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {

  data: Prisma.XOR<Prisma.TaskUpdateManyMutationInput, Prisma.TaskUncheckedUpdateManyInput>

  where?: Prisma.TaskWhereInput

  limit?: number
}

export type TaskUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {

  select?: Prisma.TaskSelectUpdateManyAndReturn<ExtArgs> | null

  omit?: Prisma.TaskOmit<ExtArgs> | null

  data: Prisma.XOR<Prisma.TaskUpdateManyMutationInput, Prisma.TaskUncheckedUpdateManyInput>

  where?: Prisma.TaskWhereInput

  limit?: number

  include?: Prisma.TaskIncludeUpdateManyAndReturn<ExtArgs> | null
}

export type TaskUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {

  select?: Prisma.TaskSelect<ExtArgs> | null

  omit?: Prisma.TaskOmit<ExtArgs> | null

  include?: Prisma.TaskInclude<ExtArgs> | null

  where: Prisma.TaskWhereUniqueInput

  create: Prisma.XOR<Prisma.TaskCreateInput, Prisma.TaskUncheckedCreateInput>

  update: Prisma.XOR<Prisma.TaskUpdateInput, Prisma.TaskUncheckedUpdateInput>
}

export type TaskDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {

  select?: Prisma.TaskSelect<ExtArgs> | null

  omit?: Prisma.TaskOmit<ExtArgs> | null

  include?: Prisma.TaskInclude<ExtArgs> | null

  where: Prisma.TaskWhereUniqueInput
}

export type TaskDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {

  where?: Prisma.TaskWhereInput

  limit?: number
}

export type TaskDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {

  select?: Prisma.TaskSelect<ExtArgs> | null

  omit?: Prisma.TaskOmit<ExtArgs> | null

  include?: Prisma.TaskInclude<ExtArgs> | null
}
