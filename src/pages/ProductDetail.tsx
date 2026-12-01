import { useParams, Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { useState, useRef } from 'react';
import { products } from '../data/products';
import { formatPrice } from '../utils/formatPrice';
import { RatingStars } from '../components/product/RatingStars';
import { Button } from '../components/ui/Button';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { useFavStore } from '../store/useFavStore';
import { useReviewStore } from '../store/useReviewStore';
import { AddToCartButton } from '../components/ui/AddToCartButton';
import toast from 'react-hot-toast';

const cssFilters = ['', 'grayscale', 'sepia', 'hue-rotate-90', 'invert'];

export default function ProductDetail() {
  const { id } = useParams();
  const rawId = Number(id);
  const productId =
    rawId > 1000 ? (rawId % 1000 === 0 ? 1 : rawId % 1000) : rawId;
  const product = products.find((p) => p.id === productId);

  const toggleFav = useFavStore((s) => s.toggle);
  const isFav = useFavStore((s) => (product ? s.has(product.id) : false));

  const { getReviews, getQuestions, addReview, addQuestion } = useReviewStore();
  const productReviews = getReviews(productId);
  const productQuestions = getQuestions(productId);

  const [filterIndex, setFilterIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'reviews' | 'questions'>(
    'reviews'
  );

  const [reviewText, setReviewText] = useState('');
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [questionText, setQuestionText] = useState('');

  const lastToastTime = useRef(0);

  const showErrorToast = (message: string) => {
    const now = Date.now();
    if (now - lastToastTime.current > 5000) {
      toast.error(message);
      lastToastTime.current = now;
    }
  };

  if (!product)
    return <p className="p-8 text-center text-lg">Товар не найден</p>;

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();

    if (!reviewAuthor.trim()) {
      showErrorToast('Пожалуйста, укажите ваше имя');
      return;
    }
    if (!reviewText.trim()) {
      showErrorToast('Пожалуйста, напишите текст отзыва');
      return;
    }

    addReview(product.id, reviewAuthor, reviewText, reviewRating);
    setReviewText('');
    setReviewAuthor('');
    toast.success('Отзыв успешно добавлен');
  };

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();

    if (!questionText.trim()) {
      showErrorToast('Пожалуйста, напишите ваш вопрос');
      return;
    }

    addQuestion(product.id, questionText);
    setQuestionText('');
    toast.success('Вопрос успешно отправлен');
  };

  const recommendedProducts = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 10);

  const finalRecommendations =
    recommendedProducts.length < 10
      ? [
          ...recommendedProducts,
          ...products
            .filter((p) => p.id !== product.id)
            .slice(0, 10 - recommendedProducts.length),
        ]
      : recommendedProducts;

  return (
    <div className="space-y-6">
      <Breadcrumbs
        paths={[
          {
            name: product.category,
            link: `/search?q=${encodeURIComponent(product.category)}`,
          },
          { name: product.title },
        ]}
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-12 lg:gap-8">
        <div className="flex flex-col-reverse gap-4 md:col-span-5 lg:flex-row">
          <div className="flex shrink-0 gap-2 overflow-x-auto pb-2 lg:w-16 lg:flex-col lg:overflow-visible lg:pb-0">
            {cssFilters.map((filter, i) => (
              <button
                key={i}
                onClick={() => setFilterIndex(i)}
                className={`aspect-square w-14 shrink-0 overflow-hidden rounded-lg border-2 lg:w-full ${filterIndex === i ? 'border-brand' : 'border-transparent'}`}
              >
                <img
                  src={product.image}
                  draggable={false}
                  className={`pointer-events-none h-full w-full object-cover ${filter}`}
                />
              </button>
            ))}
          </div>
          <div className="relative flex-1 overflow-hidden rounded-2xl bg-gray-100">
            <div className="relative w-full aspect-square">
              <img
                src={product.image}
                alt={product.title}
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                className={`pointer-events-none h-full w-full object-cover transition-all duration-300 ${cssFilters[filterIndex]}`}
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 md:col-span-7">
          <div>
            <h1 className="mb-2 text-xl font-bold text-gray-900 sm:text-2xl">
              {product.title}
            </h1>
            <RatingStars value={product.rating} />
            <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
              {product.description}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-gray-700 sm:text-base">
              Данный товар отличается высоким качеством сборки и надежностью.
              Гарантия от производителя 1 год.
            </p>
          </div>

          <div className="my-4 max-w-sm rounded-2xl bg-gray-50 p-4">
            <div className="text-2xl font-extrabold text-brand sm:text-3xl">
              {formatPrice(product.price)}
            </div>
            {product.oldPrice && (
              <div className="text-sm text-gray-400 line-through">
                {formatPrice(product.oldPrice)}
              </div>
            )}
          </div>

          <div className="flex max-w-md items-center gap-3 pt-2">
            <div className="flex-1">
              <AddToCartButton product={product} />
            </div>
            <Button
              variant="outline"
              className="px-4 sm:px-6 h-[44px]"
              onClick={() => toggleFav(product)}
            >
              <Heart
                size={22}
                className={isFav ? 'fill-brand text-brand' : ''}
              />
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-8 border-t pt-6">
        <div className="flex gap-4 overflow-x-auto whitespace-nowrap border-b sm:gap-6">
          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-3 text-base font-medium transition sm:text-lg ${activeTab === 'reviews' ? 'border-b-2 border-brand text-brand' : 'text-gray-500 hover:text-gray-900'}`}
          >
            Отзывы ({productReviews.length})
          </button>
          <button
            onClick={() => setActiveTab('questions')}
            className={`pb-3 text-base font-medium transition sm:text-lg ${activeTab === 'questions' ? 'border-b-2 border-brand text-brand' : 'text-gray-500 hover:text-gray-900'}`}
          >
            Вопросы ({productQuestions.length})
          </button>
        </div>

        <div className="py-6">
          {activeTab === 'reviews' && (
            <div className="max-w-2xl space-y-6">
              <form
                onSubmit={handleAddReview}
                className="space-y-3 rounded-xl border bg-gray-50 p-4"
              >
                <h3 className="font-semibold">Оставить отзыв</h3>
                <input
                  value={reviewAuthor}
                  onChange={(e) => setReviewAuthor(e.target.value)}
                  placeholder="Ваше имя"
                  className="w-full rounded-lg border p-2 outline-none focus:border-brand"
                />
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Текст отзыва"
                  className="w-full rounded-lg border p-2 outline-none focus:border-brand"
                  rows={3}
                />

                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">Оценка:</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        className="p-1 transition hover:scale-110"
                      >
                        <Star
                          size={24}
                          className={
                            star <= reviewRating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <Button type="submit">Отправить</Button>
              </form>

              <div className="space-y-4">
                {productReviews.map((rev) => (
                  <div key={rev.id} className="border-b pb-4">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                      <span className="font-semibold">{rev.author}</span>
                      <RatingStars value={rev.rating} />
                      <span className="text-xs text-gray-400">
                        {new Date(rev.date).toLocaleDateString('ru-RU')}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-gray-700 sm:text-base">
                      {rev.text}
                    </p>
                  </div>
                ))}
                {productReviews.length === 0 && (
                  <p className="text-gray-500">Пока нет отзывов.</p>
                )}
              </div>
            </div>
          )}

          {activeTab === 'questions' && (
            <div className="max-w-2xl space-y-6">
              <form
                onSubmit={handleAddQuestion}
                className="space-y-3 rounded-xl border bg-gray-50 p-4"
              >
                <h3 className="font-semibold">Задать вопрос</h3>
                <textarea
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  placeholder="Ваш вопрос о товаре"
                  className="w-full rounded-lg border p-2 outline-none focus:border-brand"
                  rows={2}
                />
                <Button type="submit">Отправить</Button>
              </form>
              <div className="space-y-4">
                {productQuestions.map((q) => (
                  <div key={q.id} className="border-b pb-4">
                    <p className="font-medium text-gray-900">{q.text}</p>
                    <span className="text-xs text-gray-400">
                      {new Date(q.date).toLocaleDateString('ru-RU')}
                    </span>
                  </div>
                ))}
                {productQuestions.length === 0 && (
                  <p className="text-gray-500">Пока нет вопросов.</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-12 border-t pt-8 pb-10">
        <h2 className="mb-6 text-xl font-bold text-gray-900">
          Возможно, вам понравится
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {finalRecommendations.map((p) => (
            <Link
              key={p.id}
              to={`/product/${p.id}`}
              onClick={() => window.scrollTo(0, 0)}
              className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-md border"
            >
              <div className="aspect-square w-full overflow-hidden bg-gray-100">
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-full w-full object-cover transition group-hover:scale-105"
                />
              </div>
              <div className="p-3">
                <h3 className="line-clamp-2 text-sm font-medium">{p.title}</h3>
                <div className="mt-2 font-bold text-brand">
                  {formatPrice(p.price)}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
