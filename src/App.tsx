import React from 'react';
import './App.css';

const App = () => {
  const emergencyContacts = [
    { label: 'Police (PnP)', phone: '0917-300-0000' },
    { label: 'Fire Department', phone: '(035) 225-3445' },
    { label: 'SUMC Hospital', phone: '(035) 422-6002' },
    { label: 'Holy Child Hospital', phone: '(035) 225-0510' },
  ];

  return (
    <div className="container">
      <header className="header">
        <h1>Dumaguete Safe Guide</h1>
        <p>Your quick reference for a secure stay in the City of Gentle People.</p>
      </header>

      <main className="content">
        {/* Emergency Section */}
        <section className="card emergency-card">
          <h2>🚨 Emergency Hotlines</h2>
          <div className="grid">
            {emergencyContacts.map((contact, index) => (
              <div key={index} className="contact-item">
                <span className="label">{contact.label}:</span>
                <span className="phone">{contact.phone}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Transport Safety */}
        <section className="card">
          <h2>🛺 Getting Around Safely</h2>
          <ul>
            <li><strong>Tricycle Rates:</strong> Standard fare is around ₱15-₱20 within downtown. Confirm the price before boarding if going further.</li>
            <li><strong>Night Travel:</strong> Stick to well-lit areas like the Rizal Boulevard. Use "Grab" for late-night rides if available.</li>
            <li><strong>Traffic:</strong> Be mindful of the "one-way" loop system downtown; motorcycles are everywhere!</li>
          </ul>
        </section>

        {/* Health & Weather */}
        <section className="card">
          <h2>☀️ Health & Environment</h2>
          <ul>
            <li><strong>Hydration:</strong> Stick to bottled or filtered water. The heat index can get high!</li>
            <li><strong>Flooding:</strong> Avoid the Banica River banks during heavy tropical downpours.</li>
            <li><strong>Scams:</strong> Generally rare here, but stay alert at the Pier area regarding "porters" for your bags.</li>
          </ul>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Dumaguete Safety Initiative | Stay Safe, Enjoy the Gentle People!</p>
      </footer>
    </div>
  );
};

export default App;