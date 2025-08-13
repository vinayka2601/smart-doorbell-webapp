import React from 'react';
import QRCode from 'react-qr-code';
// import '../components/QRCard.css'; 


export default function QRCard({ user }) {
  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${user.email}&su=Visitor%20at%20your%20door&body=Hi%20${user.name},%20someone%20is%20at%20your%20door!`;

  return (
    <div className="qr-card" style={{ textAlign: 'center', marginTop: '20px' }}>
      <QRCode value={gmailLink} size={200} />
      <p style={{ marginTop: '12px', fontWeight: '500' }}>
        Scan to message <strong>{user.name}</strong> via Gmail
      </p>
    </div>
  );
}
