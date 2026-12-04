import { useGetPostsQuery } from "../../entities/post/api/postsApi";
import PostList from "../../entities/post/ui/PostList";

function PostsPage() {
  const { data: posts, isLoading, isError } = useGetPostsQuery();

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Форум</h1>

      {isLoading && (
        <div className="text-center py-12">
          <p className="text-lg text-gray-600">Завантаження постів...</p>
        </div>
      )}

      {isError && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          <p>Помилка завантаження постів з сервера. Перевірте, чи запущений бекенд!</p>
        </div>
      )}

      {!isLoading && !isError && posts && (
        posts.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>Постів поки немає. Додайте перший пост у базу даних!</p>
          </div>
        ) : (
          <PostList posts={posts} />
        )
      )}
    </>
  );
}

export default PostsPage;