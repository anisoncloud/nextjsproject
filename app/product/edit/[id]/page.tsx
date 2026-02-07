"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditPage() {
  const { id } = useParams();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    fetch(`/api/product/${id}`)
      .then((r) => r.json())
      .then((d) => {
        setTitle(d.title);
        setContent(d.content);
      });
  }, [id]);

  async function update(e: any) {
    e.preventDefault();

    await fetch(`/api/product/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });

    router.push("/product");
    router.refresh();
  }

  return (
    <form onSubmit={update} style={{ padding: 40 }}>
      <h1>Edit Post</h1>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <br />
      <textarea value={content} onChange={(e) => setContent(e.target.value)} />
      <br />
      <button>Update</button>
    </form>
  );
}
