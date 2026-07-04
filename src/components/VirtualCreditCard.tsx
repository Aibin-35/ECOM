import React from 'react';

interface VirtualCreditCardProps {
  cardNumber: string;
  cardName: string;
  expiry: string;
  cvv: string;
  focusedField: string;
}

export const VirtualCreditCard: React.FC<VirtualCreditCardProps> = ({
  cardNumber,
  cardName,
  expiry,
  cvv,
  focusedField
}) => {
  const isFlipped = focusedField === 'cvv';

  // Format card number with spaces every 4 digits
  const formatCardNumber = (num: string) => {
    const defaultNum = '•••• •••• •••• ••••';
    if (!num) return defaultNum;
    
    // Remove non-digits
    const cleanNum = num.replace(/\s?/g, '');
    let formatted = '';
    for (let i = 0; i < 16; i++) {
      if (i < cleanNum.length) {
        formatted += cleanNum[i];
      } else {
        formatted += '•';
      }
      if ((i + 1) % 4 === 0 && i < 15) {
        formatted += ' ';
      }
    }
    return formatted;
  };

  return (
    <div style={{
      perspective: '1000px',
      width: '100%',
      maxWidth: '340px',
      height: '210px',
      margin: '0 auto 24px auto',
    }}>
      <div style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        transition: 'transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        transformStyle: 'preserve-3d',
        transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
      }}>
        {/* CARD FRONT */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
          boxShadow: '0 8px 24px rgba(29, 78, 216, 0.2)',
          borderRadius: '12px',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          color: '#fff',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}>
          {/* Card Type Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            {/* Gold Chip */}
            <div style={{
              width: '45px',
              height: '35px',
              borderRadius: '6px',
              background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
              boxShadow: 'inset 0 1px 3px rgba(255,255,255,0.4)',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{ position: 'absolute', width: '100%', height: '1px', top: '33%', background: 'rgba(0,0,0,0.1)' }} />
              <div style={{ position: 'absolute', width: '100%', height: '1px', top: '66%', background: 'rgba(0,0,0,0.1)' }} />
              <div style={{ position: 'absolute', height: '100%', width: '1px', left: '33%', background: 'rgba(0,0,0,0.1)' }} />
              <div style={{ position: 'absolute', height: '100%', width: '1px', left: '66%', background: 'rgba(0,0,0,0.1)' }} />
            </div>
            {/* Pay System Logo */}
            <div style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '1rem',
              letterSpacing: '1px',
              color: '#ffffff',
            }}>
              ElectroCard
            </div>
          </div>

          {/* Card Number */}
          <div style={{
            fontFamily: 'monospace',
            fontSize: '1.45rem',
            letterSpacing: '2px',
            textAlign: 'center',
            margin: '14px 0',
            fontWeight: 500,
            textShadow: '0 2px 4px rgba(0,0,0,0.2)',
          }}>
            {formatCardNumber(cardNumber)}
          </div>

          {/* Card Holder & Expiry */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div style={{ maxWidth: '75%' }}>
              <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)', letterSpacing: '1px', marginBottom: '4px' }}>Card Holder</div>
              <div style={{
                fontSize: '0.9rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}>
                {cardName || 'Guest Buyer'}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)', letterSpacing: '1px', marginBottom: '4px' }}>Expires</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600, letterSpacing: '1px' }}>
                {expiry || 'MM/YY'}
              </div>
            </div>
          </div>
        </div>

        {/* CARD BACK */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          transform: 'rotateY(180deg)',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
          borderRadius: '12px',
          padding: '20px 0',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          border: '1px solid rgba(255, 255, 255, 0.05)',
        }}>
          {/* Black Magnetic Strip */}
          <div style={{
            width: '100%',
            height: '40px',
            background: '#020205',
            marginTop: '8px',
          }} />

          {/* Signature & CVV Panel */}
          <div style={{ padding: '0 24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.5)', letterSpacing: '1px', textAlign: 'right' }}>Security Code (CVV)</div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
            }}>
              {/* White Signature Line */}
              <div style={{
                flexGrow: 1,
                height: '34px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '4px 0 0 4px',
              }} />
              {/* CVV Display Box */}
              <div style={{
                background: '#fff',
                color: '#000',
                height: '34px',
                width: '60px',
                borderRadius: '0 4px 4px 0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'monospace',
                fontWeight: 700,
                fontSize: '1rem',
                letterSpacing: '1px',
              }}>
                {cvv || '•••'}
              </div>
            </div>
          </div>

          {/* Microtext Disclaimer */}
          <div style={{
            padding: '0 24px',
            fontSize: '0.55rem',
            color: 'rgba(255, 255, 255, 0.4)',
            textAlign: 'center',
            lineHeight: '1.2',
          }}>
            This card is issued by ElectroHub Payments Inc. for sandbox validation. Security protocols active.
          </div>
        </div>
      </div>
    </div>
  );
};
