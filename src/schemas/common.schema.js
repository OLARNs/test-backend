import z from "zod";

export const intIdSchema = z.object({
  id: z.coerce
    .number("Id must be a number")
    .int("Id must be an integer")
    .positive("Id must be a positive value"),
});
