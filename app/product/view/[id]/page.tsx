async function getPost(id: string) {
  const res = await fetch(`http://localhost:3000/api/product/${id}`, {
    cache: "no-store",
  });
  return res.json();
}

export default async function ViewPage({ params }: any) {
  const post = await getPost(params.id);

  return (
    <div style={{ padding: 40 }}>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </div>
  );
}
