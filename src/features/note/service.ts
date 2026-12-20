import { db } from "#/db/client";
import { noteTable } from "#/db/schema";
import { createServerFn } from "@tanstack/react-start";
import z from "zod";

const createNoteSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
});

export const getNotes = createServerFn().handler(async () => {
  const notes = await db.select().from(noteTable);
  return notes;
});

export const createNote = createServerFn({ method: "POST" })
  .validator(createNoteSchema)
  .handler(async (ctx) => {
    const [newNote] = await db
      .insert(noteTable)
      .values({ title: ctx.data.title, content: ctx.data.content })
      .returning();

    return newNote;
  });
