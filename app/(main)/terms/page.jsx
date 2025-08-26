import { ShoppingCart, CreditCard, RefreshCw, Shield, Truck, CheckCircle } from 'lucide-react';
import React from 'react';

export default function TermsAndConditions() {
    return (
        <div className="max-w-[1920px] mx-auto p-4 sm:p-6">
            <h3 className="text-3xl font-bold mb-6 text-start">Terms & Conditions</h3>

            <div className="p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm">
                {/* Section 1 */}
                <div className="mb-8">
                    <div className="flex items-center mb-3 gap-3">
                        <ShoppingCart className="text-blue-600 w-5 h-5" strokeWidth={2} />

                        <h5 className="text-xl font-semibold">1. Ordering Process</h5>
                    </div>
                    <ul className="space-y-2 pl-2">
                        <li className="flex gap-2">
                            <span>You confirm all details (name, address, payment) are accurate</span>
                        </li>
                        <li className="flex gap-2">
                            <span>Orders subject to availability and acceptance</span>
                        </li>
                        <li className="flex gap-2">
                            <span>We may cancel orders due to stock issues or suspicious activity</span>
                        </li>
                    </ul>
                </div>

                {/* Section 2 */}
                <div className="mb-8">
                    <div className="flex items-center mb-3 gap-3">
                        <CreditCard className="text-blue-600 w-5 h-5" strokeWidth={2} />
                        <h5 className="text-xl font-semibold">2. Payment Terms</h5>
                    </div>
                    <ul className="space-y-2 pl-2">
                        <li className="flex gap-2">
                            <span>All major credit cards and PayPal accepted</span>
                        </li>
                        <li className="flex gap-2">
                            <span>Payment processed at time of order</span>
                        </li>
                        <li className="flex gap-2">
                            <span>SSL encryption protects all transactions</span>
                        </li>
                    </ul>
                </div>

                {/* Section 3 */}
                <div className="mb-8">
                    <div className="flex items-center mb-3 gap-3">
                        <RefreshCw className="text-blue-600 w-5 h-5" strokeWidth={2} />
                        <h5 className="text-xl font-semibold">3. Returns & Refunds</h5>
                    </div>
                    <ul className="space-y-2 pl-2">
                        <li className="flex gap-2">
                            <span>30-day return policy from delivery date</span>
                        </li>
                        <li className="flex gap-2">
                            <span>Items must be unused with original packaging</span>
                        </li>
                        <li className="flex gap-2">
                            <span>Refunds processed within 5 business days</span>
                        </li>
                    </ul>
                </div>

                {/* Section 4 */}
                <div className="mb-8">
                    <div className="flex items-center mb-3 gap-3">
                        <Shield className="text-blue-600 w-5 h-5" strokeWidth={2} />
                        <h5 className="text-xl font-semibold">4. Data Privacy</h5>
                    </div>
                    <ul className="space-y-2 pl-2">
                        <li className="flex gap-2">
                            <span>We collect only necessary order information</span>
                        </li>
                        <li className="flex gap-2">
                            <span>Never sell your data to third parties</span>
                        </li>
                    </ul>
                </div>

                {/* Section 5 */}
                <div>
                    <div className="flex items-center mb-3 gap-3">
                        <Truck className="text-blue-600 w-5 h-5" strokeWidth={2} />
                        <h5 className="text-xl font-semibold">5. Shipping Policy</h5>
                    </div>
                    <ul className="space-y-2 pl-2">
                        <li className="flex gap-2">
                            <span>Processing within 1-2 business days</span>
                        </li>
                        <li className="flex gap-2">
                            <span>International orders may incur customs fees</span>
                        </li>
                    </ul>
                </div>

                <div className="mt-8 pt-4 border-t border-gray-100">
                    <p className="text-sm text-gray-500">
                        <strong>Note:</strong> These terms may change without notice. Last updated on {new Date().toLocaleDateString()}
                    </p>
                </div>
            </div>
        </div>
    );
}