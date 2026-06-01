import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

const STEPS = ['ordered', 'packed', 'shipped', 'out_for_delivery', 'delivered'];
const LABELS = {
  ordered: 'Ordered',
  packed: 'Packed',
  shipped: 'Shipped',
  out_for_delivery: 'Out For Delivery',
  delivered: 'Delivered',
};

export default function OrderTrack() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    api.get(`/orders/${id}`).then((r) => setOrder(r.data));
    const interval = setInterval(() => {
      api.get(`/orders/${id}`).then((r) => setOrder(r.data));
    }, 10000);
    return () => clearInterval(interval);
  }, [id]);

  if (!order) return <div className="container page"><div className="skeleton" style={{ height: 200 }} /></div>;

  const currentStep = order.timeline?.length
    ? STEPS.indexOf(order.timeline[order.timeline.length - 1].status)
    : 0;

  return (
    <main className="page">
      <div className="container">
        <h1>Track Order #{order._id.slice(-6)}</h1>
        <p>Status: <strong>{order.status}</strong></p>
        <div className="timeline">
          {STEPS.map((step, i) => (
            <div key={step} className={`timeline-step ${i <= currentStep ? 'done' : ''}`}>
              <div className="dot" />
              <span>{LABELS[step]}</span>
            </div>
          ))}
        </div>
        <ul className="timeline-log">
          {order.timeline?.map((t, i) => (
            <li key={i}>{LABELS[t.status] || t.status} — {new Date(t.at).toLocaleString()} {t.note && `(${t.note})`}</li>
          ))}
        </ul>
        <h3>Items</h3>
        {order.orderItems?.map((item, i) => (
          <p key={i}>{item.name} x {item.qty} — ₹{item.price}</p>
        ))}
      </div>
    </main>
  );
}
