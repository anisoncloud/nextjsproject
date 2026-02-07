import Link from "next/link";

async function getPosts() {
  const res = await fetch("http://localhost:3000/api/product", {
    cache: "no-store",
  });
  return res.json();
}

export default async function HomePage() {
  const products = await getPosts();

  return (
    <div style={{ padding: 40 }}>
      <h1>All Posts</h1>
      <Link href="/product/create">Create New</Link>

      <ul>
        {products.map((p: any) => (
          <li key={p.id}>
            <b>{p.title}</b>
            <br />
            {p.content}
            <br />
            <Link href={`/product/edit/${p.id}`}>Edit</Link>
            {" | "}
            <Link href={`/product/view/${p.id}`}>View</Link>
            {" | "}
            <form action={`/product/delete/${p.id}`} method="post">
              <button>Delete</button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
