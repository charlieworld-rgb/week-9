import pg from "pg";
import { revalidatePath } from "next/cache";
import Link from "next/link";
export default async function PostPage() {
  const db = new pg.Pool({ connectionString: process.env.DB_CONN });
  async function handlePost(formData) {
    "use server";
    console.log("saving post to data base ");

    const db = new pg.Pool({ connectionString: process.env.DB_CONN });
    const title = formData.get("title");
    const content = formData.get("content");
    // const created_at = formData.get("created_at");

    await db.query("INSERT INTO posts(title,content)values($1,$2)", [
      title,
      content,
    ]);

    console.log("post sent");
    revalidatePath("/posts")
  }
  let posts = (await db.query("SELECT * FROM posts")).rows;
  return (
    <div>
      <form action={handlePost}>
        <label htmlFor="title">title</label>
        <input id="title" name="title" type="text" />
        <label htmlFor="content">content</label>
        <input id="content" name="content" type="text" />
        <button type="submit">POST</button>
      </form>

      <div>
        <h2>POSTS</h2>

        <ul>
          {posts.map((post) => (
       
            <Link href={'/posts/${post.id}'}>
            <div key={post.id}>
                <h3>{post.title}</h3>
                <p>{post.content}</p>
            </div>
            </Link>
          ))}
        </ul>
      </div>
    </div>
  );
}


