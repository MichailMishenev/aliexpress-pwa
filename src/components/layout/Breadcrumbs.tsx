import { ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export interface CrumbPath {
  name: string;
  link?: string;
}

interface BreadcrumbsProps {
  paths?: CrumbPath[];
}

export function Breadcrumbs({ paths = [] }: BreadcrumbsProps) {
  const navigate = useNavigate();

  return (
    <div className="mb-6 flex items-start gap-2 text-xs text-gray-500 select-none sm:gap-4 sm:text-sm">
      <button
        onClick={() => navigate(-1)}
        className="shrink-0 rounded-full p-1 hover:bg-gray-100 mt-0.5"
      >
        <ArrowLeft size={18} className="text-gray-900" />
      </button>
      <nav className="flex flex-wrap items-center gap-1.5 break-words">
        <Link to="/" className="hover:text-brand">
          Главная
        </Link>
        {paths.map((p, i) => (
          <span key={i} className="flex items-center gap-1.5 break-words">
            <span>/</span>
            {p.link ? (
              <Link to={p.link} className="hover:text-brand">
                {p.name}
              </Link>
            ) : (
              <span className="font-bold text-gray-900 underline break-words">
                {p.name}
              </span>
            )}
          </span>
        ))}
      </nav>
    </div>
  );
}
