import React from 'react';

const Button = ({ 
    children, 
    type = 'primary', 
    size = 'medium', 
    onClick, 
    href,
    icon,
    className = '',
    disabled = false,
    fullWidth = false
}) => {
    const getButtonStyles = () => {
        let styles = {
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            borderRadius: '50px',
            fontWeight: 500,
            cursor: disabled ? 'not-allowed' : 'pointer',
            transition: 'all 0.3s ease',
            border: 'none',
            textDecoration: 'none',
            opacity: disabled ? 0.6 : 1,
            width: fullWidth ? '100%' : 'auto'
        };

        // Size styles
        switch(size) {
            case 'small':
                styles.padding = '8px 20px';
                styles.fontSize = '0.85rem';
                break;
            case 'large':
                styles.padding = '16px 40px';
                styles.fontSize = '1.1rem';
                break;
            default:
                styles.padding = '14px 32px';
                styles.fontSize = '0.95rem';
        }

        // Type styles
        switch(type) {
            case 'primary':
                styles.background = 'var(--primary)';
                styles.color = 'var(--white)';
                styles.border = 'none';
                break;
            case 'secondary':
                styles.background = 'var(--secondary)';
                styles.color = 'var(--white)';
                styles.border = 'none';
                break;
            case 'outline':
                styles.background = 'transparent';
                styles.color = 'var(--primary)';
                styles.border = '2px solid var(--primary)';
                break;
            case 'outline-light':
                styles.background = 'transparent';
                styles.color = 'var(--white)';
                styles.border = '2px solid var(--white)';
                break;
            case 'text':
                styles.background = 'transparent';
                styles.color = 'var(--primary)';
                styles.border = 'none';
                styles.padding = '8px 16px';
                break;
            default:
                styles.background = 'var(--primary)';
                styles.color = 'var(--white)';
        }

        return styles;
    };

    const buttonStyles = getButtonStyles();

    // Hover styles
    const getHoverStyles = () => {
        if (disabled) return {};
        
        switch(type) {
            case 'primary':
                return {
                    background: 'var(--primary-dark)',
                    transform: 'translateY(-2px)',
                    boxShadow: 'var(--shadow-lg)'
                };
            case 'secondary':
                return {
                    background: 'var(--secondary-dark)',
                    transform: 'translateY(-2px)',
                    boxShadow: 'var(--shadow-lg)'
                };
            case 'outline':
                return {
                    background: 'var(--primary)',
                    color: 'var(--white)',
                    transform: 'translateY(-2px)',
                    boxShadow: 'var(--shadow-md)'
                };
            case 'outline-light':
                return {
                    background: 'var(--white)',
                    color: 'var(--dark)',
                    transform: 'translateY(-2px)',
                    boxShadow: 'var(--shadow-md)'
                };
            default:
                return {
                    color: 'var(--primary-dark)',
                    transform: 'translateY(-2px)'
                };
        }
    };

    const [isHovered, setIsHovered] = React.useState(false);

    const combinedStyles = {
        ...buttonStyles,
        ...(isHovered && !disabled ? getHoverStyles() : {})
    };

    if (href) {
        return (
            <a 
                href={href}
                className={`btn btn-${type} ${className}`}
                style={combinedStyles}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                {icon && <i className={`fas fa-${icon}`}></i>}
                {children}
            </a>
        );
    }

    return (
        <button 
            className={`btn btn-${type} ${className}`}
            style={combinedStyles}
            onClick={onClick}
            disabled={disabled}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {icon && <i className={`fas fa-${icon}`}></i>}
            {children}
        </button>
    );
};

export default Button;