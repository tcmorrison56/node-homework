const Joi = require("joi");

const taskSchema = Joi.object({
  title: Joi.string().trim().min(3).max(30).required(),
  isCompleted: Joi.boolean().default(false).not(null),
  priority: Joi.string().valid("low", "medium", "high").default("medium"),
  dueDate: Joi.date().iso().allow(null),
});

const patchTaskSchema = Joi.object({
  title: Joi.string().trim().min(3).max(30).not(null),
  isCompleted: Joi.boolean().not(null),
  priority: Joi.string().valid("low", "medium", "high"),
  dueDate: Joi.date().iso().allow(null),
})
  .min(1)
  .message("No attributes to change were specified.");

const taskQuerySchema = Joi.object({
  priority: Joi.string().valid("low", "medium", "high"),
  overdue: Joi.boolean().not(null),
  today: Joi.date().iso(),
});

module.exports = { taskSchema, patchTaskSchema, taskQuerySchema };
