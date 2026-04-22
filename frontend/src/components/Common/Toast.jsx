import React, { useEffect } from 'react';

const Toast = ({ message, type = 'success', duration = 3000, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onClose]);

    const getIcon = () => {
        switch(type) {
            case 'success':
                return 'fa-check-circle';
            case 'error':
                return 'fa-exclamation-circle';
            case 'warning':
                return 'fa-exclamation-triangle';
            default:
                return 'fa-info-circle';
        }
    };

    const getBackgroundColor = () => {
        switch(type) {
            case 'success':
                return '#10b981';
            case 'error':
                return '#ef4444';
            case 'warning':
                return '#f59e0b';
            default:
                return 'var(--primary)';
        }
    };

    return (
        <div className="toast-message" style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            background: getBackgroundColor(),
            color: 'white',
            padding: '15px 25px',
            borderRadius: '8px',
            zIndex: 9999,
            boxShadow: '0 5px 20px rgba(0,0,0,0.2)',
            animation: 'slideIn 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontSize: '0.95rem'
        }}>
            <i className={`fas ${getIcon()}`} style={{ fontSize: '1.2rem' }}></i>
            <span>{message}</span>
            <button onClick={onClose} style={{
                background: 'none',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                marginLeft: '10px',
                fontSize: '1rem',
                opacity: 0.8
            }}>
                <i className="fas fa-times"></i>
            </button>
        </div>
    );
};

export default Toast;