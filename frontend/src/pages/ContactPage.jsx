// src/pages/ContactPage.jsx - Simplified version without Firebase
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import AnnouncementBar from '../components/Layout/AnnouncementBar';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import Button from '../components/Common/Button';

const ContactPage = () => {
    const { currentUser } = useAuth();
    const [formData, setFormData] = useState({
        name: currentUser?.displayName || '',
        email: currentUser?.email || '',
        subject: '',
        message: ''
    });
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            toast.success('Message sent successfully! We\'ll get back to you soon.');
            setFormData({
                name: currentUser?.displayName || '',
                email: currentUser?.email || '',
                subject: '',
                message: ''
            });
            setSubmitting(false);
        }, 1000);
    };

    const contactMethods = [
        {
            icon: 'fas fa-envelope',
            title: 'Email Us',
            details: 'support@peenie.com',
            description: 'For general inquiries and support'
        },
        {
            icon: 'fas fa-phone-alt',
            title: 'Call Us',
            details: '+91 1800 123 4567',
            description: 'Mon-Fri, 10am - 6pm IST'
        },
        {
            icon: 'fab fa-whatsapp',
            title: 'WhatsApp',
            details: '+91 98765 43210',
            description: 'Chat with our support team'
        }
    ];

    return (
        <>
            <AnnouncementBar />
            <Header />
            <div className="contact-page" style={{
                padding: '60px 0',
                background: 'linear-gradient(135deg, #fff 0%, #f8f6f5 100%)',
                minHeight: 'calc(100vh - 200px)'
            }}>
                <div className="container">
                    <div className="contact-header" style={{
                        textAlign: 'center',
                        marginBottom: '50px'
                    }}>
                        <h1 style={{
                            fontSize: '2.5rem',
                            fontWeight: 600,
                            marginBottom: '15px',
                            fontFamily: 'var(--font-secondary)'
                        }}>Contact Us</h1>
                        <p style={{
                            fontSize: '1.1rem',
                            color: 'var(--gray)',
                            maxWidth: '600px',
                            margin: '0 auto'
                        }}>
                            Have questions? We're here to help! Reach out to us anytime.
                        </p>
                    </div>

                    <div className="contact-grid" style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '50px',
                        marginBottom: '60px'
                    }}>
                        <div className="contact-form" style={{
                            background: 'white',
                            borderRadius: '20px',
                            padding: '40px',
                            boxShadow: 'var(--shadow-md)'
                        }}>
                            <h2 style={{
                                fontSize: '1.5rem',
                                marginBottom: '25px',
                                fontFamily: 'var(--font-secondary)'
                            }}>Send us a Message</h2>
                            
                            <form onSubmit={handleSubmit}>
                                <div style={{ marginBottom: '20px' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>
                                        Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        style={{
                                            width: '100%',
                                            padding: '12px 15px',
                                            border: '1px solid var(--gray-light)',
                                            borderRadius: '10px',
                                            fontSize: '0.95rem'
                                        }}
                                    />
                                </div>

                                <div style={{ marginBottom: '20px' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        style={{
                                            width: '100%',
                                            padding: '12px 15px',
                                            border: '1px solid var(--gray-light)',
                                            borderRadius: '10px',
                                            fontSize: '0.95rem'
                                        }}
                                    />
                                </div>

                                <div style={{ marginBottom: '20px' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>
                                        Subject *
                                    </label>
                                    <input
                                        type="text"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        style={{
                                            width: '100%',
                                            padding: '12px 15px',
                                            border: '1px solid var(--gray-light)',
                                            borderRadius: '10px',
                                            fontSize: '0.95rem'
                                        }}
                                    />
                                </div>

                                <div style={{ marginBottom: '25px' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>
                                        Message *
                                    </label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows="5"
                                        style={{
                                            width: '100%',
                                            padding: '12px 15px',
                                            border: '1px solid var(--gray-light)',
                                            borderRadius: '10px',
                                            fontSize: '0.95rem',
                                            resize: 'vertical'
                                        }}
                                    ></textarea>
                                </div>

                                <Button
                                    type="primary"
                                    size="large"
                                    fullWidth
                                    disabled={submitting}
                                >
                                    {submitting ? 'Sending...' : 'Send Message'}
                                </Button>
                            </form>
                        </div>

                        <div>
                            <div className="contact-methods" style={{
                                background: 'white',
                                borderRadius: '20px',
                                padding: '40px',
                                boxShadow: 'var(--shadow-md)',
                                marginBottom: '30px'
                            }}>
                                <h2 style={{
                                    fontSize: '1.5rem',
                                    marginBottom: '25px',
                                    fontFamily: 'var(--font-secondary)'
                                }}>Get in Touch</h2>
                                
                                {contactMethods.map((method, idx) => (
                                    <div key={idx} style={{
                                        display: 'flex',
                                        gap: '15px',
                                        padding: '15px',
                                        borderBottom: idx < contactMethods.length - 1 ? '1px solid var(--gray-light)' : 'none'
                                    }}>
                                        <div style={{
                                            width: '45px',
                                            height: '45px',
                                            background: 'rgba(155,75,62,0.1)',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '1.2rem',
                                            color: 'var(--primary)'
                                        }}>
                                            <i className={method.icon}></i>
                                        </div>
                                        <div>
                                            <h3 style={{ fontSize: '1rem', marginBottom: '5px' }}>{method.title}</h3>
                                            <p style={{ fontWeight: 500, marginBottom: '5px' }}>{method.details}</p>
                                            <p style={{ fontSize: '0.85rem', color: 'var(--gray)' }}>{method.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default ContactPage;