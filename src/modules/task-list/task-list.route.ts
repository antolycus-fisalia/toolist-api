import { Hono } from "hono";
import type { AuthVariables } from "../../middleware/auth";
import * as taskListService from "./task-list.service";
import { successResponse } from "../../lib/response";
import { validateJson, validateParams } from "../../lib/validator";
import { createTaskListSchema, taskListParamsSchema, updateTaskListSchema } from "./task-list.schema";

export const taskListRoute = new Hono<{ Variables: AuthVariables }>()
    .get("", async (c) => {
        const userId = c.get("userId");
        const result = await taskListService.showTaskLists(userId);

        return successResponse(c, result, "Successfully retrieved all task lists");
    })
    .post("", validateJson(createTaskListSchema), async (c) => {
        const input = c.req.valid("json")
        const userId = c.get("userId")
        const result = await taskListService.createTaskList(input, userId)
        return successResponse(c, result, "Successfully created task list", 201)
    })
    .get("/:id", validateParams(taskListParamsSchema), async (c) => {
        const { id } = c.req.valid("param")
        const result = await taskListService.showTaskList(id, c.get("userId"))
        return successResponse(c, result, "Successfully retrieved task list")
    })
    .patch("/:id", validateParams(taskListParamsSchema), validateJson(updateTaskListSchema), async (c) => {
        const { id } = c.req.valid("param")
        const result = await taskListService.updateTaskList(c.req.valid("json"), id, c.get("userId"))
        return successResponse(c, result, "Successfully updated task list")
    })
    .delete("/:id", validateParams(taskListParamsSchema), async (c) => {
        const { id } = c.req.valid("param")
        await taskListService.deleteTaskList(id, c.get("userId"))
        return successResponse(c, null, "Successfully deleted task list")
    })
