import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorAlert from '../../components/ErrorAlert';
import { Category } from '../../types';
import { useAuth } from '../../hooks/useAuth';

const CategoryDetailPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!id) return;
    const fetchCategory = async () => {
      try {
        const response = await axios.get(`/api/categories/${id}`);
        setCategory(response.data);
      } catch (error) {
        setError('Failed to load category details. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    if (isAuthenticated) fetchCategory();
  }, [id, isAuthenticated]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Category Details</h1>
      {category ? (
        <div>
          <p><strong>Name:</strong> {category.name}</p>
          <p><strong>Description:</strong> {category.description}</p>
        </div>
      ) : (
        <p>No category details found.</p>
      )}
    </div>
  );
};

export default CategoryDetailPage;
