import { useState } from 'react';
import { toast } from 'sonner';
import { createComment } from './../../services/commets.service';

const useCommentForm = (productId, onSuccess) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const submit = async ({ content, rating }) => {
    setIsSubmitting(true);
    setError('');

    try {
      await createComment({
        productId,
        content,
        rating,
      });

      onSuccess?.();
    } catch (error) {
      console.log('Status:', error.response?.status);
      console.log('Response data:', error.response?.data);

      const message = error?.response?.data?.message || 'خطا در ثبت دیدگاه';

      setError(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return { submit, isSubmitting, error };
};

export default useCommentForm;
