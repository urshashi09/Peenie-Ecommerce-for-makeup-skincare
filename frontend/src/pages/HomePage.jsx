// src/pages/HomePage.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import AnnouncementBar from '../components/Layout/AnnouncementBar';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import Hero from '../components/Home/Hero';
import TrustBadges from '../components/Home/TrustBadges';
import HowItWorks from '../components/Home/HowItWorks';
import RewardsSection from '../components/Home/RewardsSection';
import FeaturedProducts from '../components/Home/FeaturedProducts';
import Testimonials from '../components/Home/Testimonials';
import CTASection from '../components/Home/CTASection';
import Toast from '../components/Common/Toast';
import { setToastFunction } from '../utils/storage';

const HomePage = () => {
    const [toast, setToast] = useState(null);
    const { currentUser } = useAuth();

    useEffect(() => {
        setToastFunction((message, type = 'success') => {
            setToast({ message, type });
            setTimeout(() => setToast(null), 3000);
        });
    }, []);

    const handleAddToCart = async (productId) => {
        if (!currentUser) {
            if (window.confirm('Please login to add items to cart and earn Peenies!')) {
                window.location.href = '/login';
            }
            return;
        }
        try {
            await api.addToCart(currentUser.uid, productId, 1);
            window.dispatchEvent(new Event('cartUpdated'));
            setToast({ 
                message: 'Product added to cart! +10 Peenies will be added after purchase', 
                type: 'success' 
            });
        } catch (error) {
            setToast({ message: 'Failed to add to cart', type: 'error' });
        }
    };

    return (
        <>
            <AnnouncementBar />
            <Header />
            <Hero />
            <TrustBadges />
            <HowItWorks />
            <RewardsSection />
            <FeaturedProducts onAddToCart={handleAddToCart} />
            <Testimonials />
            <CTASection />
            <Footer />
            
            {toast && (
                <Toast 
                    message={toast.message} 
                    type={toast.type} 
                    onClose={() => setToast(null)} 
                />
            )}
        </>
    );
};

export default HomePage;