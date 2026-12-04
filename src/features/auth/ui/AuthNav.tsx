import { Link } from "react-router-dom";
import { ROUTES } from "../../../shared/config/routes";
import { useGetMeQuery } from "../api/authApi";
import "./AuthForm.css";

function AuthNav() {
  const { currentData: me } = useGetMeQuery();

  if (me) {
    return (
      <nav className="auth-nav">
        <Link to={ROUTES.HOME}>Пости</Link>
        <Link to={ROUTES.PROFILE}>Профіль</Link>
        <span>
          Ви увійшли як <strong>{me.email}</strong>
        </span>
      </nav>
    );
  }

  return (
    <nav className="auth-nav">
      <Link to={ROUTES.HOME}>Пости</Link>
      <Link to={ROUTES.LOGIN}>Вхід</Link>
      <Link to={ROUTES.REGISTER}>Реєстрація</Link>
    </nav>
  );
}

export default AuthNav;