import React, { useEffect, useState } from 'react';
import { getComments } from '../../services/commets.service';

export const useProductComments = (productId) => {
  const [comments, setComments] = useState([]);
  const [nextCursor, setNextCursor] = useState(null);
  const [hasNextPage, setHasNextPage] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState('');

  const fetchComments = async (cursor) => {
    const isLoadMore = Boolean(cursor);

    if (isLoadMore) {
      setIsLoadingMore(true);
    } else {
      setIsLoading(true);
    }

    try {
      const res = await getComments(productId, 3, cursor);

      const newComments = res.data.comments || [];
      const pagination = res.data.pagination;

      setComments((prevComments) => (isLoadMore ? [...prevComments, ...newComments] : newComments));

      setNextCursor(pagination.nextCursor);
      setHasNextPage(pagination.hasNextPage);
    } catch (error) {
      setError(isLoadMore ? 'خطا در دریافت کامنت های بیشتر' : 'خطا در دریافت کامنت ها');
    } finally {
      if (isLoadMore) {
        setIsLoadingMore(false);
      } else {
        setIsLoading(false);
      }
    }
  };
  const LoadMoreComments = () => {
    if (!hasNextPage && isLoadingMore && !nextCursor) {
      return;
    }

    fetchComments(nextCursor);
  };

  useEffect(() => {
    if (productId) {
      fetchComments();
    }
  }, [productId]);

  return { comments, isLoading, isLoadingMore, error, hasNextPage, LoadMoreComments };
};
