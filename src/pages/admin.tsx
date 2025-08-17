import Link from 'next/link';

const AdminDashboard = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <nav>
        <ul className="list-none">
          <li className="mb-2">
            <Link href="/admin/users" className="text-blue-600 hover:underline">
              User Management
            </Link>
          </li>
          <li className="mb-2">
            <Link href="/admin/products" className="text-blue-600 hover:underline">
              Product Management
            </Link>
          </li>
          <li className="mb-2">
            <Link href="/admin/orders" className="text-blue-600 hover:underline">
              Order Management
            </Link>
          </li>
          <li className="mb-2">
            <Link href="/admin/analytics" className="text-blue-600 hover:underline">
              Analytics
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default AdminDashboard;
