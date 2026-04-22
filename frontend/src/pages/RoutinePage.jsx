// src/pages/RoutinePage.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import AnnouncementBar from '../components/Layout/AnnouncementBar';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';

const RoutinePage = () => {
    const { currentUser } = useAuth();
    const [routine, setRoutine] = useState({
        morning: [
            { id: 'morning_1', name: 'Gentle Cleanser', completed: false },
            { id: 'morning_2', name: 'Vitamin C Serum', completed: false },
            { id: 'morning_3', name: 'Moisturizer', completed: false },
            { id: 'morning_4', name: 'Sunscreen SPF 50', completed: false }
        ],
        night: [
            { id: 'night_1', name: 'Oil Cleanser', completed: false },
            { id: 'night_2', name: 'Gentle Face Wash', completed: false },
            { id: 'night_3', name: 'Retinol Serum', completed: false },
            { id: 'night_4', name: 'Night Cream', completed: false }
        ]
    });
    const [loading, setLoading] = useState(false);
    const [streak, setStreak] = useState(0);
    const [startDate, setStartDate] = useState(null);
    const [isUnlocked, setIsUnlocked] = useState(false);
    const [purchasedProducts, setPurchasedProducts] = useState([]);
    const [photoMilestones, setPhotoMilestones] = useState({
        day1: { taken: false, date: null, pointsEarned: false },
        day7: { taken: false, date: null, pointsEarned: false },
        day14: { taken: false, date: null, pointsEarned: false },
        day30: { taken: false, date: null, pointsEarned: false }
    });
    const [showCamera, setShowCamera] = useState(false);
    const [currentStep, setCurrentStep] = useState(null);
    const [photoPreview, setPhotoPreview] = useState(null);
    const [currentMilestone, setCurrentMilestone] = useState(null);
    const videoRef = useRef(null);
    const canvasRef = useRef(null);

    // Milestone points mapping
    const milestonePoints = {
        day1: 5,
        day7: 9,
        day14: 14,
        day30: 25
    };

    // Load routine data on mount
    useEffect(() => {
        if (currentUser) {
            loadRoutine();
            checkPurchaseStatus();
        }
    }, [currentUser]);

    const checkPurchaseStatus = () => {
        // Check if user has purchased any product
        const purchases = JSON.parse(localStorage.getItem(`purchases_${currentUser.uid}`) || '[]');
        setPurchasedProducts(purchases);
        
        // Routine is unlocked if user has at least 1 purchase
        const unlocked = purchases.length > 0;
        setIsUnlocked(unlocked);
        
        if (!unlocked) {
            toast.error('Please purchase a product to unlock your skincare routine!');
        }
    };

    const loadRoutine = () => {
        const savedRoutine = localStorage.getItem(`routine_${currentUser.uid}`);
        if (savedRoutine) {
            const parsed = JSON.parse(savedRoutine);
            setRoutine(parsed.steps || routine);
            setStreak(parsed.streak || 0);
            setStartDate(parsed.startDate || null);
            setPhotoMilestones(parsed.photoMilestones || {
                day1: { taken: false, date: null, pointsEarned: false },
                day7: { taken: false, date: null, pointsEarned: false },
                day14: { taken: false, date: null, pointsEarned: false },
                day30: { taken: false, date: null, pointsEarned: false }
            });
        } else if (isUnlocked) {
            // First time user after purchase - set start date to today
            const today = new Date().toISOString();
            setStartDate(today);
            saveRoutine(routine, 0, today, photoMilestones);
        }
    };

    const saveRoutine = (updatedRoutine, newStreak, newStartDate, updatedMilestones) => {
        localStorage.setItem(`routine_${currentUser.uid}`, JSON.stringify({
            steps: updatedRoutine,
            streak: newStreak,
            startDate: newStartDate,
            photoMilestones: updatedMilestones,
            lastUpdated: new Date().toISOString()
        }));
    };

    // Calculate days since start
    const getDaysSinceStart = () => {
        if (!startDate) return 0;
        const start = new Date(startDate);
        const today = new Date();
        const diffTime = Math.abs(today - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    // Check which milestone is available
    const getAvailableMilestone = () => {
        const days = getDaysSinceStart();
        
        if (days >= 30 && !photoMilestones.day30.taken) return { milestone: 'day30', day: 30, points: 25 };
        if (days >= 14 && !photoMilestones.day14.taken) return { milestone: 'day14', day: 14, points: 14 };
        if (days >= 7 && !photoMilestones.day7.taken) return { milestone: 'day7', day: 7, points: 9 };
        if (days >= 1 && !photoMilestones.day1.taken) return { milestone: 'day1', day: 1, points: 5 };
        
        return null;
    };

    // Open camera for milestone photo
    const openMilestoneCamera = () => {
        if (!isUnlocked) {
            toast.error('Please purchase a product to unlock routines and milestones!');
            return;
        }
        
        const availableMilestone = getAvailableMilestone();
        if (!availableMilestone) {
            const days = getDaysSinceStart();
            if (days < 1) {
                toast.error('You need to complete at least 1 day of routine before taking a milestone photo!');
            } else {
                toast.success('You have already taken all milestone photos! Great job!');
            }
            return;
        }
        
        setCurrentMilestone(availableMilestone);
        setShowCamera(true);
        startCamera();
    };

    // Open camera for routine step
    const openStepCamera = (step) => {
        if (!isUnlocked) {
            toast.error('Please purchase a product to unlock your skincare routine!');
            return;
        }
        setCurrentStep(step);
        setShowCamera(true);
        startCamera();
    };

    // Start camera
    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
        } catch (err) {
            console.error("Camera error:", err);
            toast.error("Unable to access camera. Please check permissions.");
            setShowCamera(false);
        }
    };

    // Stop camera
    const stopCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const tracks = videoRef.current.srcObject.getTracks();
            tracks.forEach(track => track.stop());
            videoRef.current.srcObject = null;
        }
    };

    // Take photo and handle based on type (step or milestone)
    const takePhotoAndComplete = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            const context = canvas.getContext('2d');
            
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            context.drawImage(video, 0, 0, canvas.width, canvas.height);
            
            canvas.toBlob(async (blob) => {
                // Create preview
                const reader = new FileReader();
                reader.onloadend = () => {
                    setPhotoPreview(reader.result);
                };
                reader.readAsDataURL(blob);
                
                // Handle based on type
                if (currentMilestone) {
                    await completeMilestone();
                } else if (currentStep) {
                    await completeStep();
                }
                
                // Stop camera and close modal
                stopCamera();
                setShowCamera(false);
                setPhotoPreview(null);
                
            }, 'image/jpeg', 0.8);
        }
    };

    // Complete a routine step
    const completeStep = async () => {
        if (!currentStep) return;
        
        setLoading(true);
        
        // Update local state
        const updatedRoutine = { ...routine };
        let stepFound = false;
        
        for (const time of ['morning', 'night']) {
            const stepIndex = updatedRoutine[time].findIndex(s => s.id === currentStep.id);
            if (stepIndex !== -1 && !updatedRoutine[time][stepIndex].completed) {
                updatedRoutine[time][stepIndex].completed = true;
                stepFound = true;
                break;
            }
        }
        
        if (stepFound) {
            // Update streak (only if this is the first completion of the day)
            const today = new Date().toDateString();
            const lastCompletion = localStorage.getItem(`last_completion_${currentUser.uid}`);
            
            let newStreak = streak;
            if (lastCompletion !== today) {
                newStreak = streak + 1;
                setStreak(newStreak);
                localStorage.setItem(`last_completion_${currentUser.uid}`, today);
            }
            
            setRoutine(updatedRoutine);
            saveRoutine(updatedRoutine, newStreak, startDate, photoMilestones);
            
            // Award 2 Peenies
            toast.success(`+2 Peenies for completing ${currentStep.name}`);
            
            // Check for streak bonuses
            if (newStreak === 7) {
                toast.success('🎉 7-day streak! +10 Bonus Peenies');
            } else if (newStreak === 30) {
                toast.success('🎉 30-day streak! +25 Bonus Peenies');
            }
        }
        
        setLoading(false);
        setCurrentStep(null);
    };

    // Complete a milestone photo
    const completeMilestone = async () => {
        if (!currentMilestone) return;
        
        setLoading(true);
        
        const updatedMilestones = { ...photoMilestones };
        updatedMilestones[currentMilestone.milestone] = {
            taken: true,
            date: new Date().toISOString(),
            pointsEarned: true
        };
        
        setPhotoMilestones(updatedMilestones);
        saveRoutine(routine, streak, startDate, updatedMilestones);
        
        // Award milestone points
        toast.success(`🎉 Day ${currentMilestone.day} Milestone! +${currentMilestone.points} Peenies`);
        
        setLoading(false);
        setCurrentMilestone(null);
    };

    const retakePhoto = () => {
        setPhotoPreview(null);
        startCamera();
    };

    const cancelCamera = () => {
        stopCamera();
        setShowCamera(false);
        setCurrentStep(null);
        setCurrentMilestone(null);
        setPhotoPreview(null);
    };

    const daysSinceStart = getDaysSinceStart();
    const availableMilestone = getAvailableMilestone();
    const allMorningCompleted = routine.morning.every(step => step.completed);
    const allNightCompleted = routine.night.every(step => step.completed);

    // Locked state - show purchase required message
    if (!isUnlocked) {
        return (
            <>
                <AnnouncementBar />
                <Header />
                <div className="routine-page" style={{
                    padding: '80px 0',
                    background: 'linear-gradient(135deg, #fff 0%, #f8f6f5 100%)',
                    minHeight: 'calc(100vh - 200px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <div className="container">
                        <div style={{
                            maxWidth: '500px',
                            margin: '0 auto',
                            textAlign: 'center',
                            background: 'white',
                            borderRadius: '24px',
                            padding: '50px 40px',
                            boxShadow: 'var(--shadow-lg)'
                        }}>
                            <div style={{
                                width: '80px',
                                height: '80px',
                                background: 'var(--primary-light)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 25px'
                            }}>
                                <i className="fas fa-lock" style={{ fontSize: '2.5rem', color: 'var(--primary)' }}></i>
                            </div>
                            <h2 style={{
                                fontSize: '1.8rem',
                                marginBottom: '15px',
                                fontFamily: 'var(--font-secondary)'
                            }}>Routine Planner Locked</h2>
                            <p style={{ color: 'var(--gray)', marginBottom: '25px', lineHeight: 1.6 }}>
                                Purchase any product from our store to unlock your personalized skincare routine planner and start earning Peenies!
                            </p>
                            <div style={{
                                background: 'rgba(216,201,182,0.2)',
                                padding: '15px',
                                borderRadius: '12px',
                                marginBottom: '30px'
                            }}>
                                <p style={{ fontSize: '0.9rem' }}>
                                    <i className="fas fa-gift" style={{ color: 'var(--primary)', marginRight: '8px' }}></i>
                                    When you unlock, you'll get:
                                </p>
                                <ul style={{
                                    listStyle: 'none',
                                    marginTop: '10px',
                                    fontSize: '0.85rem',
                                    color: 'var(--gray-dark)'
                                }}>
                                    <li>✓ Complete morning & night routine tracking</li>
                                    <li>✓ Earn 2 Peenies for every completed step</li>
                                    <li>✓ Photo milestones: Earn up to 53 Peenies</li>
                                    <li>✓ Streak bonuses: +10 at 7 days, +25 at 30 days</li>
                                </ul>
                            </div>
                            <Link to="/products">
                                <button style={{
                                    padding: '14px 40px',
                                    background: 'var(--primary)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '50px',
                                    fontSize: '1rem',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    width: '100%'
                                }}>
                                    <i className="fas fa-shopping-bag"></i> Shop Now to Unlock
                                </button>
                            </Link>
                            <p style={{
                                marginTop: '20px',
                                fontSize: '0.75rem',
                                color: 'var(--gray)'
                            }}>
                                Already purchased? <a href="#" onClick={() => window.location.reload()} style={{ color: 'var(--primary)' }}>Refresh</a>
                            </p>
                        </div>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    // Unlocked state - show full routine
    return (
        <>
            <AnnouncementBar />
            <Header />
            <div className="routine-page" style={{
                padding: '60px 0',
                background: 'linear-gradient(135deg, #fff 0%, #f8f6f5 100%)',
                minHeight: 'calc(100vh - 200px)'
            }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <h1 style={{
                            fontSize: '2.5rem',
                            fontWeight: 600,
                            marginBottom: '10px',
                            fontFamily: 'var(--font-secondary)'
                        }}>Skincare Routine Planner</h1>
                        <p style={{ color: 'var(--gray)' }}>Complete your daily steps and earn Peenies!</p>
                    </div>

                    {/* Streak Banner */}
                    <div style={{
                        background: 'linear-gradient(135deg, #f59e0b, #f97316)',
                        borderRadius: '16px',
                        padding: '20px 30px',
                        color: 'white',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '30px',
                        flexWrap: 'wrap',
                        gap: '15px'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <i className="fas fa-fire" style={{ fontSize: '2rem' }}></i>
                            <div>
                                <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Current Streak</div>
                                <div style={{ fontSize: '1.8rem', fontWeight: 700 }}>{streak} days</div>
                            </div>
                        </div>
                        <div>
                            <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Day {daysSinceStart} of Journey</div>
                            <div>Started: {startDate ? new Date(startDate).toLocaleDateString() : 'Today'}</div>
                        </div>
                        <div>
                            <span style={{
                                background: 'rgba(255,255,255,0.2)',
                                padding: '5px 12px',
                                borderRadius: '20px',
                                fontSize: '0.8rem'
                            }}>
                                <i className="fas fa-shopping-bag"></i> {purchasedProducts.length} Product{purchasedProducts.length !== 1 ? 's' : ''} Purchased
                            </span>
                        </div>
                    </div>

                    {/* Photo Milestone Banner */}
                    <div style={{
                        background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                        borderRadius: '16px',
                        padding: '20px 30px',
                        color: 'white',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '30px',
                        flexWrap: 'wrap',
                        gap: '15px'
                    }}>
                        <div>
                            <h3 style={{ marginBottom: '8px' }}>📸 Photo Milestone Challenge</h3>
                            <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>
                                {availableMilestone ? 
                                    `Day ${availableMilestone.day} milestone available! Earn +${availableMilestone.points} Peenies` : 
                                    daysSinceStart < 1 ? 
                                    'Complete 1 day of routine to unlock Day 1 milestone' : 
                                    'All milestones completed! Great job!'}
                            </p>
                        </div>
                        {availableMilestone && (
                            <button
                                onClick={openMilestoneCamera}
                                disabled={loading}
                                style={{
                                    padding: '10px 25px',
                                    background: 'white',
                                    color: 'var(--primary)',
                                    border: 'none',
                                    borderRadius: '30px',
                                    cursor: 'pointer',
                                    fontWeight: 600,
                                    fontSize: '0.9rem'
                                }}
                            >
                                <i className="fas fa-camera"></i> Take Day {availableMilestone.day} Photo
                            </button>
                        )}
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '30px'
                    }}>
                        {/* Morning Routine */}
                        <div style={{
                            background: 'white',
                            borderRadius: '20px',
                            padding: '30px',
                            boxShadow: 'var(--shadow-md)'
                        }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                marginBottom: '25px',
                                paddingBottom: '15px',
                                borderBottom: '2px solid var(--light)'
                            }}>
                                <i className="fas fa-sun" style={{ fontSize: '1.5rem', color: '#f59e0b' }}></i>
                                <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Morning Routine</h2>
                                {allMorningCompleted && (
                                    <span style={{
                                        marginLeft: 'auto',
                                        background: '#10b981',
                                        color: 'white',
                                        padding: '4px 12px',
                                        borderRadius: '20px',
                                        fontSize: '0.8rem'
                                    }}>
                                        <i className="fas fa-check"></i> Completed
                                    </span>
                                )}
                            </div>
                            
                            {routine.morning.map((step, idx) => (
                                <div key={step.id} style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    padding: '15px',
                                    marginBottom: '10px',
                                    background: step.completed ? 'rgba(16,185,129,0.1)' : 'var(--light)',
                                    borderRadius: '12px'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                        <span style={{
                                            width: '30px',
                                            height: '30px',
                                            background: step.completed ? '#10b981' : 'var(--gray-light)',
                                            color: 'white',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontWeight: 600
                                        }}>{idx + 1}</span>
                                        <span style={{ fontWeight: 500 }}>{step.name}</span>
                                    </div>
                                    {step.completed ? (
                                        <i className="fas fa-check-circle" style={{ color: '#10b981', fontSize: '1.2rem' }}></i>
                                    ) : (
                                        <button
                                            onClick={() => openStepCamera(step)}
                                            disabled={loading}
                                            style={{
                                                padding: '8px 20px',
                                                background: 'var(--primary)',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '25px',
                                                cursor: 'pointer',
                                                fontSize: '0.85rem',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px'
                                            }}
                                        >
                                            <i className="fas fa-camera"></i> Take Photo & Complete
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Night Routine */}
                        <div style={{
                            background: 'white',
                            borderRadius: '20px',
                            padding: '30px',
                            boxShadow: 'var(--shadow-md)'
                        }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                marginBottom: '25px',
                                paddingBottom: '15px',
                                borderBottom: '2px solid var(--light)'
                            }}>
                                <i className="fas fa-moon" style={{ fontSize: '1.5rem', color: '#6366f1' }}></i>
                                <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Night Routine</h2>
                                {allNightCompleted && (
                                    <span style={{
                                        marginLeft: 'auto',
                                        background: '#10b981',
                                        color: 'white',
                                        padding: '4px 12px',
                                        borderRadius: '20px',
                                        fontSize: '0.8rem'
                                    }}>
                                        <i className="fas fa-check"></i> Completed
                                    </span>
                                )}
                            </div>
                            
                            {routine.night.map((step, idx) => (
                                <div key={step.id} style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    padding: '15px',
                                    marginBottom: '10px',
                                    background: step.completed ? 'rgba(16,185,129,0.1)' : 'var(--light)',
                                    borderRadius: '12px'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                        <span style={{
                                            width: '30px',
                                            height: '30px',
                                            background: step.completed ? '#10b981' : 'var(--gray-light)',
                                            color: 'white',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontWeight: 600
                                        }}>{idx + 1}</span>
                                        <span style={{ fontWeight: 500 }}>{step.name}</span>
                                    </div>
                                    {step.completed ? (
                                        <i className="fas fa-check-circle" style={{ color: '#10b981', fontSize: '1.2rem' }}></i>
                                    ) : (
                                        <button
                                            onClick={() => openStepCamera(step)}
                                            disabled={loading}
                                            style={{
                                                padding: '8px 20px',
                                                background: 'var(--primary)',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '25px',
                                                cursor: 'pointer',
                                                fontSize: '0.85rem',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px'
                                            }}
                                        >
                                            <i className="fas fa-camera"></i> Take Photo & Complete
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Milestone Progress */}
                    <div style={{
                        marginTop: '40px',
                        background: 'white',
                        borderRadius: '16px',
                        padding: '25px',
                        boxShadow: 'var(--shadow-sm)'
                    }}>
                        <h3 style={{ marginBottom: '20px' }}>Photo Milestone Progress</h3>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(4, 1fr)',
                            gap: '15px'
                        }}>
                            {[
                                { key: 'day1', day: 1, points: 5 },
                                { key: 'day7', day: 7, points: 9 },
                                { key: 'day14', day: 14, points: 14 },
                                { key: 'day30', day: 30, points: 25 }
                            ].map(milestone => (
                                <div key={milestone.key} style={{
                                    textAlign: 'center',
                                    padding: '15px',
                                    background: photoMilestones[milestone.key].taken ? 'rgba(16,185,129,0.1)' : 'var(--light)',
                                    borderRadius: '12px'
                                }}>
                                    <div style={{
                                        fontSize: '1.5rem',
                                        marginBottom: '8px'
                                    }}>
                                        {photoMilestones[milestone.key].taken ? '✅' : '📸'}
                                    </div>
                                    <div style={{ fontWeight: 600 }}>Day {milestone.day}</div>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--primary)' }}>+{milestone.points} Peenies</div>
                                    {photoMilestones[milestone.key].taken && (
                                        <div style={{
                                            fontSize: '0.7rem',
                                            color: '#10b981',
                                            marginTop: '5px'
                                        }}>
                                            Completed {new Date(photoMilestones[milestone.key].date).toLocaleDateString()}
                                        </div>
                                    )}
                                    {daysSinceStart >= milestone.day && !photoMilestones[milestone.key].taken && (
                                        <div style={{
                                            fontSize: '0.7rem',
                                            color: '#f59e0b',
                                            marginTop: '5px'
                                        }}>
                                            Available Now!
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Progress Summary */}
                    <div style={{
                        marginTop: '40px',
                        background: 'white',
                        borderRadius: '16px',
                        padding: '25px',
                        boxShadow: 'var(--shadow-sm)'
                    }}>
                        <h3 style={{ marginBottom: '20px' }}>Today's Progress</h3>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '30px'
                        }}>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span>Morning Routine</span>
                                    <span>{routine.morning.filter(s => s.completed).length}/{routine.morning.length}</span>
                                </div>
                                <div style={{
                                    height: '8px',
                                    background: 'var(--gray-light)',
                                    borderRadius: '4px',
                                    overflow: 'hidden'
                                }}>
                                    <div style={{
                                        width: `${(routine.morning.filter(s => s.completed).length / routine.morning.length) * 100}%`,
                                        height: '100%',
                                        background: 'var(--primary)',
                                        borderRadius: '4px'
                                    }}></div>
                                </div>
                            </div>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span>Night Routine</span>
                                    <span>{routine.night.filter(s => s.completed).length}/{routine.night.length}</span>
                                </div>
                                <div style={{
                                    height: '8px',
                                    background: 'var(--gray-light)',
                                    borderRadius: '4px',
                                    overflow: 'hidden'
                                }}>
                                    <div style={{
                                        width: `${(routine.night.filter(s => s.completed).length / routine.night.length) * 100}%`,
                                        height: '100%',
                                        background: 'var(--primary)',
                                        borderRadius: '4px'
                                    }}></div>
                                </div>
                            </div>
                        </div>
                        <div style={{
                            marginTop: '20px',
                            padding: '15px',
                            background: 'rgba(216,201,182,0.2)',
                            borderRadius: '12px',
                            textAlign: 'center'
                        }}>
                            <i className="fas fa-coins" style={{ color: 'var(--primary)', marginRight: '8px' }}></i>
                            <span>
                                Today's potential earnings: <strong>
                                    {(routine.morning.filter(s => !s.completed).length + routine.night.filter(s => !s.completed).length) * 2}
                                </strong> Peenies
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Camera Modal */}
            {showCamera && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.95)',
                    zIndex: 9999,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column'
                }}>
                    <div style={{
                        background: 'white',
                        borderRadius: '20px',
                        padding: '25px',
                        maxWidth: '95vw',
                        maxHeight: '90vh',
                        textAlign: 'center'
                    }}>
                        <h3 style={{ marginBottom: '10px' }}>
                            {currentMilestone ? `Day ${currentMilestone.day} Milestone Photo` : currentStep?.name}
                        </h3>
                        <p style={{ marginBottom: '20px', color: 'var(--gray)' }}>
                            {currentMilestone ? `Earn +${currentMilestone.points} Peenies` : 'Complete this step to earn +2 Peenies'}
                        </p>
                        
                        {photoPreview ? (
                            <div>
                                <img 
                                    src={photoPreview} 
                                    alt="Preview" 
                                    style={{
                                        width: '100%',
                                        maxWidth: '400px',
                                        borderRadius: '12px',
                                        marginBottom: '20px',
                                        border: '2px solid var(--primary)'
                                    }}
                                />
                                <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
                                    <button
                                        onClick={retakePhoto}
                                        style={{
                                            padding: '12px 24px',
                                            background: 'var(--gray-light)',
                                            border: 'none',
                                            borderRadius: '30px',
                                            cursor: 'pointer',
                                            fontSize: '1rem',
                                            fontWeight: 500
                                        }}
                                    >
                                        <i className="fas fa-redo-alt"></i> Retake
                                    </button>
                                    <button
                                        onClick={takePhotoAndComplete}
                                        style={{
                                            padding: '12px 24px',
                                            background: 'var(--primary)',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '30px',
                                            cursor: 'pointer',
                                            fontSize: '1rem',
                                            fontWeight: 500
                                        }}
                                    >
                                        <i className="fas fa-check"></i> {currentMilestone ? 'Claim Reward' : 'Complete Step'}
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <video
                                    ref={videoRef}
                                    autoPlay
                                    playsInline
                                    style={{
                                        width: '100%',
                                        maxWidth: '500px',
                                        borderRadius: '12px',
                                        marginBottom: '20px',
                                        background: '#000'
                                    }}
                                />
                                <canvas ref={canvasRef} style={{ display: 'none' }} />
                                <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
                                    <button
                                        onClick={cancelCamera}
                                        style={{
                                            padding: '12px 24px',
                                            background: 'var(--gray-light)',
                                            border: 'none',
                                            borderRadius: '30px',
                                            cursor: 'pointer',
                                            fontSize: '1rem',
                                            fontWeight: 500
                                        }}
                                    >
                                        <i className="fas fa-times"></i> Cancel
                                    </button>
                                    <button
                                        onClick={takePhotoAndComplete}
                                        style={{
                                            padding: '12px 24px',
                                            background: 'var(--primary)',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '30px',
                                            cursor: 'pointer',
                                            fontSize: '1rem',
                                            fontWeight: 500
                                        }}
                                    >
                                        <i className="fas fa-camera"></i> Take Photo
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}

            <Footer />

            <style>{`
                @media (max-width: 768px) {
                    .routine-grid {
                        grid-template-columns: 1fr !important;
                    }
                    .milestone-progress > div {
                        grid-template-columns: repeat(2, 1fr) !important;
                    }
                }
            `}</style>
        </>
    );
};

export default RoutinePage;