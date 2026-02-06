const events = [
  { status: 'created', at: '2026-02-06 09:00' },
  { status: 'assigned', at: '2026-02-06 09:15' },
  { status: 'picked_up', at: '2026-02-06 09:40' },
];

export function ShipmentTimeline() {
  return (
    <section>
      <h3>Shipment Timeline</h3>
      <ul>
        {events.map((event) => (
          <li key={event.status}>{event.status} — {event.at}</li>
        ))}
      </ul>
    </section>
  );
}
