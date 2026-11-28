"use client";

import { useState } from "react";

export default function StitchedButton({ orderId }) {
  const [stitched, setStitched] = useState(false);
  console.log(
    "StitchedButton render for order",
    orderId,
    stitched ? "Stitched" : "Not stitched",
  );

  return (
    <>
      <p className="status-line" role="status" aria-live="polite">
        <span
          className={stitched ? "status-dot done" : "status-dot"}
          aria-hidden="true"
        />
        {stitched ? "Stitched" : "Not stitched"}
      </p>
      <p className="status-help">
        {stitched
          ? "The final stitch is in. This garment is ready for its customer."
          : "Once the garment is finished, mark it stitched to keep this order up to date."}
      </p>
      <button
        className="button primary"
        type="button"
        disabled={stitched}
        onClick={() => setStitched(true)}
      >
        {stitched ? "Stitched ✓" : "Stitched"}
      </button>
    </>
  );
}
