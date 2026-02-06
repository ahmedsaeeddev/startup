import { Link } from 'react-router-dom';

export function PublicHomePage() {
  return (
    <main className="screen">
      <h1>Courier Portal</h1>
      <p>Book deliveries, track shipments, and manage riders in real time.</p>
      <div className="actions">
        <Link to="/dashboard" className="button">Open dashboard</Link>
        <Link to="/admin" className="button ghost">Admin</Link>
      </div>
    </main>
  );
}
