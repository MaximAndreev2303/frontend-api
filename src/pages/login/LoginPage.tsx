import { Navigate, useNavigate } from "react-router-dom";
import { useGetMeQuery } from "../../features/auth/api/authApi";
import LoginForm from "../../features/auth/ui/LoginForm";
import { ROUTES } from "../../shared/config/routes";

function LoginPage() {
  const navigate = useNavigate();
  const { currentData: me, isLoading } = useGetMeQuery();

  if (isLoading) return null;
  if (me) return <Navigate to={ROUTES.HOME} replace />;

  return <LoginForm onSuccess={() => navigate(ROUTES.HOME)} />;
}

export default LoginPage;