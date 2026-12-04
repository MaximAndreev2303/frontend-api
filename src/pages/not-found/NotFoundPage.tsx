import { Link } from "react-router-dom";
import { ROUTES } from "../../shared/config/routes";

function NotFoundPage() {
  return (
    <div className="text-center py-12">
      <h1 className="text-3xl font-bold mb-6">404</h1>
      <p>Сторінку не знайдено</p>
      <Link to={ROUTES.HOME}>На головну</Link>
    </div>
  );
}

export default NotFoundPage;