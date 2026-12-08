import * as runtime from "@prisma/client/runtime/client"
import type * as Prisma from "./prismaNamespace.ts"

const config: runtime.GetPrismaClientConfig = {
  "previewFeatures": [],
  "clientVersion": "7.10.1",
  "engineVersion": "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8",
  "activeProvider": "postgresql",
  "inlineSchema": "generator client {\n  provider = \"prisma-client\"\n  output   = \"../src/generated/prisma\"\n}\n\ndatasource db {\n  provider = \"postgresql\"\n}\n\nmodel User {\n  id           String   @id @default(uuid()) @db.Uuid\n  username     String   @unique\n  passwordHash String\n  name         String\n  createdAt    DateTime @default(now())\n  updatedAt    DateTime @updatedAt\n\n  taskLists TaskList[]\n}\n\nmodel TaskList {\n  id        String   @id @default(uuid()) @db.Uuid\n  name      String\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  userId String @db.Uuid\n  user   User   @relation(fields: [userId], references: [id])\n\n  tasks Task[]\n\n  @@index([userId])\n}\n\nmodel Task {\n  id          String    @id @default(uuid()) @db.Uuid\n  title       String\n  description String    @default(\"\")\n  dueDate     DateTime?\n  dueHour     Int?\n  dueMinute   Int?\n  isPriority  Boolean   @default(false)\n  isDone      Boolean   @default(false)\n  createdAt   DateTime  @default(now())\n  updatedAt   DateTime  @updatedAt\n\n  taskListId String   @db.Uuid\n  taskList   TaskList @relation(fields: [taskListId], references: [id])\n\n  @@index([taskListId, isDone, dueDate])\n}\n",
  "runtimeDataModel": {
    "models": {},
    "enums": {},
    "types": {}
  },
  "parameterizationSchema": {
    "strings": [],
    "graph": ""
  }
}

config.runtimeDataModel = JSON.parse("{\"models\":{\"User\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"username\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"passwordHash\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"taskLists\",\"kind\":\"object\",\"type\":\"TaskList\",\"relationName\":\"TaskListToUser\"}],\"dbName\":null,\"schema\":null},\"TaskList\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"userId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"user\",\"kind\":\"object\",\"type\":\"User\",\"relationName\":\"TaskListToUser\"},{\"name\":\"tasks\",\"kind\":\"object\",\"type\":\"Task\",\"relationName\":\"TaskToTaskList\"}],\"dbName\":null,\"schema\":null},\"Task\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"title\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"description\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"dueDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"dueHour\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"dueMinute\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"isPriority\",\"kind\":\"scalar\",\"type\":\"Boolean\"},{\"name\":\"isDone\",\"kind\":\"scalar\",\"type\":\"Boolean\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"taskListId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"taskList\",\"kind\":\"object\",\"type\":\"TaskList\",\"relationName\":\"TaskToTaskList\"}],\"dbName\":null,\"schema\":null}},\"enums\":{},\"types\":{}}")
config.parameterizationSchema = {
  strings: JSON.parse("[\"where\",\"orderBy\",\"cursor\",\"user\",\"taskList\",\"tasks\",\"_count\",\"taskLists\",\"User.findUnique\",\"User.findUniqueOrThrow\",\"User.findFirst\",\"User.findFirstOrThrow\",\"User.findMany\",\"data\",\"User.createOne\",\"User.createMany\",\"User.createManyAndReturn\",\"User.updateOne\",\"User.updateMany\",\"User.updateManyAndReturn\",\"create\",\"update\",\"User.upsertOne\",\"User.deleteOne\",\"User.deleteMany\",\"having\",\"_min\",\"_max\",\"User.groupBy\",\"User.aggregate\",\"TaskList.findUnique\",\"TaskList.findUniqueOrThrow\",\"TaskList.findFirst\",\"TaskList.findFirstOrThrow\",\"TaskList.findMany\",\"TaskList.createOne\",\"TaskList.createMany\",\"TaskList.createManyAndReturn\",\"TaskList.updateOne\",\"TaskList.updateMany\",\"TaskList.updateManyAndReturn\",\"TaskList.upsertOne\",\"TaskList.deleteOne\",\"TaskList.deleteMany\",\"TaskList.groupBy\",\"TaskList.aggregate\",\"Task.findUnique\",\"Task.findUniqueOrThrow\",\"Task.findFirst\",\"Task.findFirstOrThrow\",\"Task.findMany\",\"Task.createOne\",\"Task.createMany\",\"Task.createManyAndReturn\",\"Task.updateOne\",\"Task.updateMany\",\"Task.updateManyAndReturn\",\"Task.upsertOne\",\"Task.deleteOne\",\"Task.deleteMany\",\"_avg\",\"_sum\",\"Task.groupBy\",\"Task.aggregate\",\"AND\",\"OR\",\"NOT\",\"id\",\"title\",\"description\",\"dueDate\",\"dueHour\",\"dueMinute\",\"isPriority\",\"isDone\",\"createdAt\",\"updatedAt\",\"taskListId\",\"equals\",\"in\",\"notIn\",\"lt\",\"lte\",\"gt\",\"gte\",\"not\",\"contains\",\"startsWith\",\"endsWith\",\"name\",\"userId\",\"username\",\"passwordHash\",\"every\",\"some\",\"none\",\"is\",\"isNot\",\"connectOrCreate\",\"upsert\",\"createMany\",\"set\",\"disconnect\",\"delete\",\"connect\",\"updateMany\",\"deleteMany\",\"increment\",\"decrement\",\"multiply\",\"divide\"]"),
  graph: "tAEdMAoHAABqACBAAABmADBBAAAOABBCAABmADBDAQAAAAFLQABpACFMQABpACFZAQBoACFbAQAAAAFcAQBoACEBAAAAAQAgCgMAAHIAIAUAAHMAIEAAAHEAMEEAAAMAEEIAAHEAMEMBAGcAIUtAAGkAIUxAAGkAIVkBAGgAIVoBAGcAIQIDAACnAQAgBQAAqAEAIAoDAAByACAFAABzACBAAABxADBBAAADABBCAABxADBDAQAAAAFLQABpACFMQABpACFZAQBoACFaAQBnACEDAAAAAwAgAQAABAAwAgAABQAgDwQAAHAAIEAAAGwAMEEAAAcAEEIAAGwAMEMBAGcAIUQBAGgAIUUBAGgAIUZAAG0AIUcCAG4AIUgCAG4AIUkgAG8AIUogAG8AIUtAAGkAIUxAAGkAIU0BAGcAIQQEAACmAQAgRgAAdAAgRwAAdAAgSAAAdAAgDwQAAHAAIEAAAGwAMEEAAAcAEEIAAGwAMEMBAAAAAUQBAGgAIUUBAGgAIUZAAG0AIUcCAG4AIUgCAG4AIUkgAG8AIUogAG8AIUtAAGkAIUxAAGkAIU0BAGcAIQMAAAAHACABAAAIADACAAAJACABAAAABwAgAQAAAAMAIAEAAAABACAKBwAAagAgQAAAZgAwQQAADgAQQgAAZgAwQwEAZwAhS0AAaQAhTEAAaQAhWQEAaAAhWwEAaAAhXAEAaAAhAQcAAKUBACADAAAADgAgAQAADwAwAgAAAQAgAwAAAA4AIAEAAA8AMAIAAAEAIAMAAAAOACABAAAPADACAAABACAHBwAApAEAIEMBAAAAAUtAAAAAAUxAAAAAAVkBAAAAAVsBAAAAAVwBAAAAAQENAAATACAGQwEAAAABS0AAAAABTEAAAAABWQEAAAABWwEAAAABXAEAAAABAQ0AABUAMAENAAAVADAHBwAAlwEAIEMBAHoAIUtAAH4AIUxAAH4AIVkBAHoAIVsBAHoAIVwBAHoAIQIAAAABACANAAAYACAGQwEAegAhS0AAfgAhTEAAfgAhWQEAegAhWwEAegAhXAEAegAhAgAAAA4AIA0AABoAIAIAAAAOACANAAAaACADAAAAAQAgFAAAEwAgFQAAGAAgAQAAAAEAIAEAAAAOACADBgAAlAEAIBoAAJYBACAbAACVAQAgCUAAAGUAMEEAACEAEEIAAGUAMEMBAFEAIUtAAFYAIUxAAFYAIVkBAFIAIVsBAFIAIVwBAFIAIQMAAAAOACABAAAgADAZAAAhACADAAAADgAgAQAADwAwAgAAAQAgAQAAAAUAIAEAAAAFACADAAAAAwAgAQAABAAwAgAABQAgAwAAAAMAIAEAAAQAMAIAAAUAIAMAAAADACABAAAEADACAAAFACAHAwAAkgEAIAUAAJMBACBDAQAAAAFLQAAAAAFMQAAAAAFZAQAAAAFaAQAAAAEBDQAAKQAgBUMBAAAAAUtAAAAAAUxAAAAAAVkBAAAAAVoBAAAAAQENAAArADABDQAAKwAwBwMAAIQBACAFAACFAQAgQwEAegAhS0AAfgAhTEAAfgAhWQEAegAhWgEAegAhAgAAAAUAIA0AAC4AIAVDAQB6ACFLQAB-ACFMQAB-ACFZAQB6ACFaAQB6ACECAAAAAwAgDQAAMAAgAgAAAAMAIA0AADAAIAMAAAAFACAUAAApACAVAAAuACABAAAABQAgAQAAAAMAIAMGAACBAQAgGgAAgwEAIBsAAIIBACAIQAAAZAAwQQAANwAQQgAAZAAwQwEAUQAhS0AAVgAhTEAAVgAhWQEAUgAhWgEAUQAhAwAAAAMAIAEAADYAMBkAADcAIAMAAAADACABAAAEADACAAAFACABAAAACQAgAQAAAAkAIAMAAAAHACABAAAIADACAAAJACADAAAABwAgAQAACAAwAgAACQAgAwAAAAcAIAEAAAgAMAIAAAkAIAwEAACAAQAgQwEAAAABRAEAAAABRQEAAAABRkAAAAABRwIAAAABSAIAAAABSSAAAAABSiAAAAABS0AAAAABTEAAAAABTQEAAAABAQ0AAD8AIAtDAQAAAAFEAQAAAAFFAQAAAAFGQAAAAAFHAgAAAAFIAgAAAAFJIAAAAAFKIAAAAAFLQAAAAAFMQAAAAAFNAQAAAAEBDQAAQQAwAQ0AAEEAMAwEAAB_ACBDAQB6ACFEAQB6ACFFAQB6ACFGQAB7ACFHAgB8ACFIAgB8ACFJIAB9ACFKIAB9ACFLQAB-ACFMQAB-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-ACFMQAB-ACFZAQB6ACFaAQB6ACEGAwAAhAEAIEMBAHoAIUtAAH4AIUxAAH4AIVkBAHoAIVoBAHoAIQIGAAUHBgIDAwABBQoDBgAEAQQAAgEFCwABBwwAAAAAAwYAChoACxsADAAAAAMGAAoaAAsbAAwBAwABAQMAAQMGABEaABIbABMAAAADBgARGgASGwATAQQAAgEEAAIFBgAYGgAbGwAcPAAZPQAaAAAAAAAFBgAYGgAbGwAcPAAZPQAaCAIBCQ0BChABCxEBDBIBDhQBDxYGEBcHERkBEhsGExwIFh0BFx4BGB8GHCIJHSMNHiQCHyUCICYCIScCIigCIyoCJCwGJS0OJi8CJzEGKDIPKTMCKjQCKzUGLDgQLTkULjoDLzsDMDwDMT0DMj4DM0ADNEIGNUMVNkUDN0cGOEgWOUkDOkoDO0sGPk4XP08d"
}

async function decodeBase64AsWasm(wasmBase64: string): Promise<WebAssembly.Module> {
  const { Buffer } = await import('node:buffer')
  const wasmArray = Buffer.from(wasmBase64, 'base64')
  return new WebAssembly.Module(wasmArray)
}

config.compilerWasm = {
  getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.mjs"),

  getQueryCompilerWasmModule: async () => {
    const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.wasm-base64.mjs")
    return await decodeBase64AsWasm(wasm)
  },

  importName: "./query_compiler_fast_bg.js"
}

export type LogOptions<ClientOptions extends Prisma.PrismaClientOptions> =
  'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never

export interface PrismaClientConstructor {

  new <
    Options extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
    LogOpts extends LogOptions<Options> = LogOptions<Options>,
    OmitOpts extends Prisma.PrismaClientOptions['omit'] = Options extends { omit: infer U } ? U : Prisma.PrismaClientOptions['omit'],
    ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs
  >(options: Prisma.PrismaClientConstructorArgs<Options>): PrismaClient<LogOpts, OmitOpts, ExtArgs>
}

export interface PrismaClient<
  in LogOpts extends Prisma.LogLevel = never,
  in out OmitOpts extends Prisma.PrismaClientOptions['omit'] = Prisma.PrismaClientOptions['omit'],
  in out ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

  $on<V extends LogOpts>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  $connect(): runtime.Types.Utils.JsPromise<void>;

  $disconnect(): runtime.Types.Utils.JsPromise<void>;

  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;

  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): runtime.Types.Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => runtime.Types.Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): runtime.Types.Utils.JsPromise<R>

  $extends: runtime.Types.Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<OmitOpts>, ExtArgs, runtime.Types.Utils.Call<Prisma.TypeMapCb<OmitOpts>, {
    extArgs: ExtArgs
  }>>

  get user(): Prisma.UserDelegate<ExtArgs, { omit: OmitOpts }>;

  get taskList(): Prisma.TaskListDelegate<ExtArgs, { omit: OmitOpts }>;

  get task(): Prisma.TaskDelegate<ExtArgs, { omit: OmitOpts }>;
}

export function getPrismaClientClass(): PrismaClientConstructor {
  return runtime.getPrismaClient(config) as unknown as PrismaClientConstructor
}
