import { useEffect, useState } from 'react';
import axios from 'axios';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import { Category } from '../types';
import { useAuth } from '../hooks/useAuth';
import Link from 'next/link';

const CategoriesPage = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('/api/categories');
        setCategories(response.data);
      } catch (error) {
        setError('Failed to load categories. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    if (isAuthenticated) fetchCategories();
  }, [isAuthenticated]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Categories</h1>
      <ul className="list-disc pl-5">
        {categories.map(category => (
          <li key={category.id} className="mb-2">
            <Link href={`/categories/${category.id}`} className="text-blue-600 hover:underline">
              {category.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoriesPage;
