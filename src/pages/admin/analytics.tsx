import { useEffect, useState } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorAlert from '../../components/ErrorAlert';
import { Report } from '../../types';
import { useAuth } from '../../hooks/useAuth';

const AdminAnalyticsPage = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await axios.get('/api/admin/reports');
        setReports(response.data);
      } catch (error) {
        setError('Failed to load reports. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    if (isAuthenticated) fetchReports();
  }, [isAuthenticated]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;

  const data = {
    labels: reports.map(report => report.report_type),
    datasets: [
      {
        label: 'Report Data',
        data: reports.map(report => report.content.length),
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Analytics</h1>
      <Bar data={data} />
    </div>
  );
};

export default AdminAnalyticsPage;
