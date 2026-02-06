import { ShipmentTimeline } from '../components/ShipmentTimeline';

export function DashboardPage() {
  return (
    <main className="screen">
      <h2>Customer / Merchant Dashboard</h2>
      <p>Starter scaffold with shipment timeline and booking hooks.</p>
      <ShipmentTimeline />
    </main>
  );
}
