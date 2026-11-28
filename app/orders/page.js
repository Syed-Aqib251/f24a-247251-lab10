import Link from "next/link";
import orders from "../orders";

export const metadata = { title: "Order book" };

export default function OrdersPage() {
  const mondayCount = orders.filter((order) => order.due === "Monday").length;
  const totalValue = orders.reduce((total, order) => total + order.price, 0);
  return (
    <>
      <section className="page-top">
        <div>
          <p className="eyebrow">
            <span className="tiny-line" /> THE WORKROOM
          </p>
          <h1>The order book</h1>
          <p className="page-description">
            Every garment has a story. Here is where we keep the details.
          </p>
        </div>
        <p className="book-index">A place for every promise.</p>
      </section>
      <section className="stats" aria-label="Order summary">
        <div className="stat">
          <p className="stat-label">On the books</p>
          <span className="stat-value">
            {orders.length}
            <small>orders</small>
          </span>
        </div>
        <div className="stat">
          <p className="stat-label">Due Monday</p>
          <span className="stat-value">
            {mondayCount}
            <small>garments</small>
          </span>
        </div>
        <div className="stat">
          <p className="stat-label">Order value</p>
          <span className="stat-value">
            <small>Rs</small> {totalValue.toLocaleString("en-PK")}
          </span>
        </div>
      </section>
      <section aria-labelledby="all-orders">
        <div className="section-bar">
          <h2 id="all-orders">All orders</h2>
          <p>Select an order to view its details</p>
        </div>
        <div className="order-table">
          <div className="table-head" aria-hidden="true">
            <span>No.</span>
            <span>Customer</span>
            <span>Garment</span>
            <span>Price</span>
            <span>Due day</span>
            <span />
          </div>
          {orders.map((order) => (
            <Link
              href={`/orders/${order.id}`}
              prefetch={false}
              aria-label={`Order ${order.id}: ${order.customer}, ${order.dress}, Rs ${order.price}, due ${order.due}`}
              className="order-row"
              key={order.id}
            >
              <span className="order-number">
                {String(order.id).padStart(2, "0")}
              </span>
              <span className="customer">
                {order.customer}
                <small>ORDER #{String(order.id).padStart(3, "0")}</small>
              </span>
              <span className="dress">{order.dress}</span>
              <span className="price">
                Rs {order.price.toLocaleString("en-PK")}
              </span>
              <span className="due-pill">{order.due}</span>
              <span className="row-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          ))}
        </div>
        <div className="list-footer">
          <p className="monday-count">Due Monday: {mondayCount}</p>
          <p>Good work begins with the little details.</p>
        </div>
      </section>
    </>
  );
}
