import { Route, Routes } from "react-router-dom";
import LoginPage from "../../pages/login/LoginPage";
import NotFoundPage from "../../pages/not-found/NotFoundPage";
import PostsPage from "../../pages/posts/PostsPage";
import ProfilePage from "../../pages/profile/ProfilePage";
import RegisterPage from "../../pages/register/RegisterPage";
import { ROUTES } from "../../shared/config/routes";
import MainLayout from "../layouts/MainLayout";

export function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path={ROUTES.HOME} element={<PostsPage />} />
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
        <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default AppRouter;