import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { createNote, getNotes } from "#/features/note/service";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Home,
  loader: () => getNotes(),
});

function Home() {
  const router = useRouter()
  const notes = Route.useLoaderData();
  const [title,setTitle]= useState("")
  const [content,setContent]= useState("")

  async function createNoteHandler() {
    await createNote({
      data: {
        title: title,
        content: content
      }
    })

    setTitle("")
    setContent("")

    await router.invalidate()
  }

  return (
    <div className="p-8">
      <section className="flex flex-col gap-3 max-w-2xs pb-8">
        <input placeholder="Title" className="border" onChange={(event) => setTitle(event.target.value)} value={title} />
        <textarea placeholder="Content" className="border" onChange={(event) => setContent(event.target.value)} value ={content}></textarea>
        <button className="border-black p-2 bg-blue-600 rounded text-white" onClick={createNoteHandler}>Create Note</button>
      </section>
      {notes.map((note) => {
        return <div key={note.id}> {note.title} </div>;
      })}
      <Link to="/profile">Go to Profile</Link>
    </div>
  );
}
