
import React, { Suspense } from "react";
import OrderTrackingPage from "@/components/order/OrderTracking";

export default function OrderTracking() {
  return(
  <>
    <Suspense
      fallback={
        <div className="text-center text-gray-400 py-8">
          Loading order tracking...
        </div>
      }
    >
      <OrderTrackingPage />
    </Suspense>
  </>
  );
}
