import { Check, CreditCard, QrCode, Smartphone } from 'lucide-react';

export function HeroPaymentScene() {
  return (
    <div className="hero-payment-scene" aria-hidden="true">
      <div className="hero-payment-glow" />

      <div className="hero-payment-float hero-payment-float--card">
        <CreditCard size={18} />
        <div>
          <strong>Card checkout</strong>
          <span>Visa · Mastercard</span>
        </div>
      </div>

      <div className="hero-payment-float hero-payment-float--mobile">
        <Smartphone size={18} />
        <div>
          <strong>Mobile money</strong>
          <span>M-PESA · Airtel</span>
        </div>
      </div>

      <div className="hero-payment-float hero-payment-float--qr">
        <QrCode size={18} />
        <div>
          <strong>Scan &amp; pay</strong>
          <span>QR at checkout</span>
        </div>
      </div>

      <div className="hero-payment-float hero-payment-float--success">
        <span className="hero-payment-check">
          <Check size={16} strokeWidth={3} />
        </span>
        <div>
          <strong>Payment received</strong>
          <span>KES 24,500 · settled</span>
        </div>
      </div>
    </div>
  );
}
