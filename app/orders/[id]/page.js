import Link from "next/link";
import StitchedButton from "../../StitchedButton";
import { notFound } from "next/navigation";
import orders from "../../orders";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const order = orders.find((item) => String(item.id) === id);
  return {
    title: order
      ? `Order ${order.id} for ${order.customer}`
      : "Order not found",
  };
}

export default async function OrderPage({ params }) {
  const { id } = await params;
  const order = orders.find((item) => String(item.id) === id);
  console.log("Order page for", id);
  if (!order) notFound();

  return (
    <>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/orders">Order book</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">
          Order #{String(order.id).padStart(3, "0")}
        </span>
      </nav>
      <section className="detail-heading">
        <p className="eyebrow">
          <span className="tiny-line" /> A PROMISE IN PROGRESS
        </p>
        <h1>
          {order.customer}’s {order.dress}
        </h1>
        <p>
          Order #{String(order.id).padStart(3, "0")}{" "}
          <span aria-hidden="true">·</span> Made to measure. Kept on record.
        </p>
      </section>
      <div className="detail-grid">
        <section className="detail-card" aria-labelledby="order-details">
          <h2 id="order-details">The details</h2>
          <hr className="card-rule" />
          <dl className="details">
            <div>
              <dt>Customer</dt>
              <dd>{order.customer}</dd>
            </div>
            <div>
              <dt>Garment</dt>
              <dd>{order.dress}</dd>
            </div>
            <div>
              <dt>Agreed price</dt>
              <dd>Rs {order.price.toLocaleString("en-PK")}</dd>
            </div>
            <div>
              <dt>Due day</dt>
              <dd>{order.due}</dd>
            </div>
          </dl>
          <p className="detail-note">
            Every detail matters, from the first cut to the last stitch.
          </p>
        </section>
        <section className="status-card" aria-labelledby="stitching-status">
          <span className="status-icon" aria-hidden="true">
            ✂
          </span>
          <h2 id="stitching-status">Stitching status</h2>
          <StitchedButton key={order.id} orderId={order.id} />
        </section>
      </div>
      <Link className="back-link" href="/orders">
        ← Back to the order book
      </Link>
    </>
  );
}
