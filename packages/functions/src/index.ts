import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { onDocumentCreated } from 'firebase-functions/v2/firestore';
import { onSchedule } from 'firebase-functions/v2/scheduler';
import { initializeApp } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

initializeApp();
const db = getFirestore();

const transitions: Record<string, string[]> = {
  created: ['assigned', 'cancelled'],
  assigned: ['picked_up', 'cancelled'],
  picked_up: ['in_transit', 'returned'],
  in_transit: ['delivered', 'returned'],
  delivered: [],
  returned: [],
  cancelled: [],
};

export const onShipmentCreate = onDocumentCreated('shipments/{shipmentId}', async (event) => {
  const data = event.data?.data();
  if (!data) return;
  const trackingId = `TRK-${Date.now().toString(36).toUpperCase()}`;
  await event.data?.ref.set(
    {
      trackingId,
      status: data.status ?? 'created',
      updatedAt: FieldValue.serverTimestamp(),
      timeline: [{ status: 'created', timestamp: FieldValue.serverTimestamp(), meta: { source: 'system' } }],
    },
    { merge: true },
  );
});

export const assignRider = onCall(async (request) => {
  if (!request.auth?.token?.role || request.auth.token.role !== 'admin') {
    throw new HttpsError('permission-denied', 'Admin role required.');
  }
  const { shipmentId, riderId } = request.data as { shipmentId: string; riderId: string };
  await db.collection('shipments').doc(shipmentId).set(
    {
      assignedRider: riderId,
      status: 'assigned',
      updatedAt: FieldValue.serverTimestamp(),
      timeline: FieldValue.arrayUnion({ status: 'assigned', timestamp: new Date(), meta: { riderId } }),
    },
    { merge: true },
  );
  return { ok: true };
});

export const updateStatus = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'Authentication required.');
  }
  const { shipmentId, nextStatus } = request.data as { shipmentId: string; nextStatus: string };
  const ref = db.collection('shipments').doc(shipmentId);

  await db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists) throw new HttpsError('not-found', 'Shipment not found');
    const shipment = snap.data() as { status: string };
    if (!transitions[shipment.status]?.includes(nextStatus)) {
      throw new HttpsError('failed-precondition', `Invalid transition: ${shipment.status} -> ${nextStatus}`);
    }
    tx.set(
      ref,
      {
        status: nextStatus,
        updatedAt: FieldValue.serverTimestamp(),
        timeline: FieldValue.arrayUnion({ status: nextStatus, timestamp: new Date(), meta: { by: request.auth?.uid } }),
      },
      { merge: true },
    );
  });

  return { ok: true };
});

export const generateInvoice = onSchedule('every day 01:00', async () => {
  console.log(JSON.stringify({ msg: 'Invoice generation triggered' }));
});
