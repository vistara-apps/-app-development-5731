import React, { ReactNode } from 'react';
import { useTokenGating } from '../hooks/useTokenGating';
import { usePaymentContext } from '../contexts/PaymentContext';
import Card from './ui/Card';
import Button from './ui/Button';
import { Lock, Loader2 } from 'lucide-react';

interface TokenGateGuardProps {
  children: ReactNode;
  requiredAccess?: string;
  paymentAmount?: string;
}

const TokenGateGuard = ({ 
  children, 
  requiredAccess = "Premium Alpha Access",
  paymentAmount = "$5"
}: TokenGateGuardProps) => {
  const { hasAccess, loading, isConnected } = useTokenGating();
  const { createSession } = usePaymentContext();
  const [paying, setPaying] = React.useState(false);
  const [paid, setPaid] = React.useState(false);

  const handlePayment = async () => {
    try {
      setPaying(true);
      await createSession(paymentAmount);
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
    } finally {
      setPaying(false);
    }
  };

  if (loading) {
    return (
      <Card className="text-center">
        <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
        <p className="text-gray-600">Verifying access...</p>
      </Card>
    );
  }

  if (!isConnected) {
    return (
      <Card className="text-center">
        <Lock className="w-12 h-12 mx-auto mb-4 text-gray-400" />
        <h3 className="text-xl font-semibold mb-2">Connect Wallet Required</h3>
        <p className="text-gray-600 mb-6">
          Please connect your wallet to access exclusive content.
        </p>
      </Card>
    );
  }

  if (!hasAccess && !paid) {
    return (
      <Card className="text-center">
        <Lock className="w-12 h-12 mx-auto mb-4 text-gray-400" />
        <h3 className="text-xl font-semibold mb-2">Premium Access Required</h3>
        <p className="text-gray-600 mb-6">
          Unlock {requiredAccess} with a one-time payment of {paymentAmount}.
        </p>
        <Button 
          onClick={handlePayment}
          disabled={paying}
          className="w-full max-w-xs"
        >
          {paying ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
              Processing...
            </>
          ) : (
            `Pay ${paymentAmount} to Access`
          )}
        </Button>
      </Card>
    );
  }

  return <>{children}</>;
};

export default TokenGateGuard;