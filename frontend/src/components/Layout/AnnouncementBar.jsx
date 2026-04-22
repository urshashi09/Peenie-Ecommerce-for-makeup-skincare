// src/components/Layout/AnnouncementBar.jsx
import React from 'react';

const AnnouncementBar = () => {
    return (
        <div className="announcement-bar" style={{
            background: 'var(--primary)',
            color: 'var(--white)',
            padding: '10px 0',
            fontSize: '0.9rem'
        }}>
            <div className="container" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '10px'
            }}>
                <p>✨ Join Peenie Rewards: Earn points on every purchase from India's favorite brands</p>
                <a href="#rewards" className="announcement-link" style={{
                    color: 'var(--white)',
                    textDecoration: 'none',
                    fontWeight: 500,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                }}>Learn More <i className="fas fa-arrow-right"></i></a>
            </div>
        </div>
    );
};

export default AnnouncementBar;