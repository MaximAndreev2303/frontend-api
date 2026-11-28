import { useState } from "react";
import { useGetPostsQuery, useGetMeQuery } from "./api/baseApi";
import Header from "./components/Header";
import PostList from "./components/PostList";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import "./components/AuthForm.css";

type View = "posts" | "login" | "register";

export function App() {
  const [view, setView] = useState<View>("posts");
  const { data: posts, isLoading, isError } = useGetPostsQuery();
  const { currentData: me } = useGetMeQuery();

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {me ? (
          <p className="auth-nav">
            Ви увійшли як <strong>{me.email}</strong>
          </p>
        ) : (
          <nav className="auth-nav">
            <button onClick={() => setView("posts")}>Пости</button>
            <button onClick={() => setView("login")}>Вхід</button>
            <button onClick={() => setView("register")}>Реєстрація</button>
          </nav>
        )}

        {!me && view === "login" && <LoginForm onSuccess={() => setView("posts")} />}
        {!me && view === "register" && <RegisterForm onSuccess={() => setView("login")} />}

        {(me || view === "posts") && (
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
        )}
      </main>
    </div>
  );
}

export default App;