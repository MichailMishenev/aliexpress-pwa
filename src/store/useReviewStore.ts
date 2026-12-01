import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Review, Question } from '../types';

interface ReviewState {
  reviews: Review[];
  questions: Question[];
  addReview: (
    productId: number,
    author: string,
    text: string,
    rating: number
  ) => void;
  addQuestion: (productId: number, text: string) => void;
  getReviews: (productId: number) => Review[];
  getQuestions: (productId: number) => Question[];
}

export const useReviewStore = create<ReviewState>()(
  persist(
    (set, get) => ({
      reviews: [],
      questions: [],
      addReview: (productId, author, text, rating) => {
        const newReview: Review = {
          id: `rev-${Date.now()}`,
          productId,
          author,
          text,
          rating,
          date: new Date().toISOString(),
        };
        set((s) => ({ reviews: [newReview, ...s.reviews] }));
      },
      addQuestion: (productId, text) => {
        const newQuestion: Question = {
          id: `q-${Date.now()}`,
          productId,
          text,
          date: new Date().toISOString(),
        };
        set((s) => ({ questions: [newQuestion, ...s.questions] }));
      },
      getReviews: (productId) =>
        get().reviews.filter((r) => r.productId === productId),
      getQuestions: (productId) =>
        get().questions.filter((q) => q.productId === productId),
    }),
    { name: 'reviews-storage' }
  )
);
