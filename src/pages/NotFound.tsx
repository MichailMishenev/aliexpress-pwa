import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-4xl font-extrabold text-brand">404</h1>
      <p className="mb-4 text-gray-500">Страница не найдена</p>
      <Link to="/">
        <Button>На главную</Button>
      </Link>
    </div>
  );
}
