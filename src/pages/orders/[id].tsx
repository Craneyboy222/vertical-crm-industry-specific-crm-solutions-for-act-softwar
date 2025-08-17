import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorAlert from '../../components/ErrorAlert';
import { Order } from '../../types';
import { useAuth } from '../../hooks/useAuth';

const OrderDetailPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!id) return;
    const fetchOrder = async () => {
      try {
        const response = await axios.get(`/api/orders/${id}`);
        setOrder(response.data);
      } catch (error) {
        setError('Failed to load order details. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    if (isAuthenticated) fetchOrder();
  }, [id, isAuthenticated]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Order Details</h1>
      {order ? (
        <div>
          <p><strong>Order ID:</strong> {order.id}</p>
          <p><strong>Product:</strong> {order.productName}</p>
          <p><strong>Quantity:</strong> {order.quantity}</p>
          <p><strong>Total Price:</strong> ${order.totalPrice}</p>
          <p><strong>Status:</strong> {order.status}</p>
        </div>
      ) : (
        <p>No order details found.</p>
      )}
    </div>
  );
};

export default OrderDetailPage;
