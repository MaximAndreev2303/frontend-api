import { Navigate } from "react-router-dom";
import { useGetMeQuery } from "../../features/auth/api/authApi";
import { ROUTES } from "../../shared/config/routes";

function ProfilePage() {
  const { currentData: me, isLoading } = useGetMeQuery();

  if (isLoading) return null;
  if (!me) return <Navigate to={ROUTES.LOGIN} replace />;

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Профіль</h1>
      <p>
        Email: <strong>{me.email}</strong>
      </p>
    </>
  );
}

export default ProfilePage;