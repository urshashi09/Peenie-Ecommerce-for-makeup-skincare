// src/pages/RegisterPage.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import AnnouncementBar from '../components/Layout/AnnouncementBar';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';

const RegisterPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { signUp, signInWithGoogle, signInWithFacebook } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (password !== confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }
        
        if (password.length < 6) {
            toast.error('Password must be at least 6 characters');
            return;
        }
        
        setLoading(true);
        
        const result = await signUp(email, password, name);
        
        if (result.success) {
            toast.success('Account created successfully! Welcome to Peenie.');
            toast.success('You received 50 bonus Peenies!');
            navigate('/dashboard');
        } else {
            toast.error(result.error);
        }
        
        setLoading(false);
    };

    const handleGoogleSignIn = async () => {
        setLoading(true);
        const result = await signInWithGoogle();
        
        if (result.success) {
            toast.success('Account created successfully with Google!');
            toast.success('You received 50 bonus Peenies!');
            navigate('/dashboard');
        } else {
            toast.error(result.error);
        }
        
        setLoading(false);
    };

    const handleFacebookSignIn = async () => {
        setLoading(true);
        const result = await signInWithFacebook();
        
        if (result.success) {
            toast.success('Account created successfully with Facebook!');
            toast.success('You received 50 bonus Peenies!');
            navigate('/dashboard');
        } else {
            toast.error(result.error);
        }
        
        setLoading(false);
    };

    return (
        <>
            <AnnouncementBar />
            <Header />
            <div className="auth-page" style={{
                minHeight: 'calc(100vh - 200px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '60px 20px',
                background: 'linear-gradient(135deg, #fff 0%, #f8f6f5 100%)'
            }}>
                <div className="auth-container" style={{
                    maxWidth: '450px',
                    width: '100%',
                    background: 'white',
                    borderRadius: '20px',
                    padding: '40px',
                    boxShadow: 'var(--shadow-lg)'
                }}>
                    <h2 style={{
                        fontSize: '2rem',
                        fontWeight: 600,
                        marginBottom: '10px',
                        fontFamily: 'var(--font-secondary)',
                        textAlign: 'center'
                    }}>Create Account</h2>
                    <p style={{
                        textAlign: 'center',
                        color: 'var(--gray)',
                        marginBottom: '30px'
                    }}>Join Peenie and start earning rewards</p>

                    <form onSubmit={handleSubmit}>
                        <div className="form-group" style={{ marginBottom: '20px' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                fontWeight: 500
                            }}>Full Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                style={{
                                    width: '100%',
                                    padding: '12px 15px',
                                    border: '1px solid var(--gray-light)',
                                    borderRadius: '10px',
                                    fontSize: '1rem'
                                }}
                                placeholder="John Doe"
                            />
                        </div>

                        <div className="form-group" style={{ marginBottom: '20px' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                fontWeight: 500
                            }}>Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                style={{
                                    width: '100%',
                                    padding: '12px 15px',
                                    border: '1px solid var(--gray-light)',
                                    borderRadius: '10px',
                                    fontSize: '1rem'
                                }}
                                placeholder="you@example.com"
                            />
                        </div>

                        <div className="form-group" style={{ marginBottom: '20px' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                fontWeight: 500
                            }}>Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                style={{
                                    width: '100%',
                                    padding: '12px 15px',
                                    border: '1px solid var(--gray-light)',
                                    borderRadius: '10px',
                                    fontSize: '1rem'
                                }}
                                placeholder="At least 6 characters"
                            />
                        </div>

                        <div className="form-group" style={{ marginBottom: '25px' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                fontWeight: 500
                            }}>Confirm Password</label>
                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                                style={{
                                    width: '100%',
                                    padding: '12px 15px',
                                    border: '1px solid var(--gray-light)',
                                    borderRadius: '10px',
                                    fontSize: '1rem'
                                }}
                                placeholder="Confirm your password"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                width: '100%',
                                padding: '14px',
                                background: 'var(--primary)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '50px',
                                fontSize: '1rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                                transition: 'all 0.3s',
                                marginBottom: '20px'
                            }}
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </button>
                    </form>

                    <div className="divider" style={{
                        textAlign: 'center',
                        margin: '20px 0',
                        position: 'relative'
                    }}>
                        <span style={{
                            background: 'white',
                            padding: '0 15px',
                            color: 'var(--gray)',
                            fontSize: '0.9rem'
                        }}>OR</span>
                        <div style={{
                            position: 'absolute',
                            top: '50%',
                            left: 0,
                            right: 0,
                            height: '1px',
                            background: 'var(--gray-light)',
                            zIndex: -1
                        }}></div>
                    </div>

                    <button
                        onClick={handleGoogleSignIn}
                        disabled={loading}
                        style={{
                            width: '100%',
                            padding: '12px',
                            background: 'white',
                            color: 'var(--dark)',
                            border: '1px solid var(--gray-light)',
                            borderRadius: '50px',
                            fontSize: '0.95rem',
                            fontWeight: 500,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px',
                            marginBottom: '12px'
                        }}
                    >
                        <i className="fab fa-google"></i> Continue with Google
                    </button>

                    <button
                        onClick={handleFacebookSignIn}
                        disabled={loading}
                        style={{
                            width: '100%',
                            padding: '12px',
                            background: '#1877f2',
                            color: 'white',
                            border: 'none',
                            borderRadius: '50px',
                            fontSize: '0.95rem',
                            fontWeight: 500,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px',
                            marginBottom: '20px'
                        }}
                    >
                        <i className="fab fa-facebook"></i> Continue with Facebook
                    </button>

                    <p style={{ textAlign: 'center', color: 'var(--gray)', fontSize: '0.9rem' }}>
                        Already have an account?{' '}
                        <Link to="/login" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 500 }}>
                            Sign in
                        </Link>
                    </p>
                    
                    <p style={{
                        textAlign: 'center',
                        fontSize: '0.75rem',
                        color: 'var(--gray)',
                        marginTop: '20px'
                    }}>
                        By signing up, you agree to our Terms of Service and Privacy Policy
                    </p>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default RegisterPage;