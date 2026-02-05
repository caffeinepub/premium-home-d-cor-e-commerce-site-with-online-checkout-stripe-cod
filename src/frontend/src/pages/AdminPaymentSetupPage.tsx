import AdminGuard from '../components/admin/AdminGuard';
import PaymentSetup from '../components/admin/PaymentSetup';
import { usePageMeta } from '../hooks/seo/usePageMeta';

export default function AdminPaymentSetupPage() {
  usePageMeta('Admin - Payment Setup');

  return (
    <AdminGuard>
      <div className="container py-16">
        <div className="mx-auto max-w-2xl">
          <h1 className="mb-8 text-3xl font-bold">Payment Configuration</h1>
          <PaymentSetup />
        </div>
      </div>
    </AdminGuard>
  );
}
