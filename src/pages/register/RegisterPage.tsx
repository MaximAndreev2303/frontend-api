import { Navigate, useNavigate } from "react-router-dom";
import { useGetMeQuery } from "../../features/auth/api/authApi";
import RegisterForm from "../../features/auth/ui/RegisterForm";
import { ROUTES } from "../../shared/config/routes";

function RegisterPage() {
  const navigate = useNavigate();
  const { currentData: me, isLoading } = useGetMeQuery();

  if (isLoading) return null;
  if (me) return <Navigate to={ROUTES.HOME} replace />;

  return <RegisterForm onSuccess={() => navigate(ROUTES.LOGIN)} />;
}

export default RegisterPage;