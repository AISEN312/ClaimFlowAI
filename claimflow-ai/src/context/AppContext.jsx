import { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
    const [userRole, setUserRole] = useState('landing'); // landing, policyholder, adjuster
    const [claims, setClaims] = useState([]);

    // Mock function to add a new claim
    const addClaim = (claimData) => {
        const newClaim = {
            id: Math.random().toString(36).substr(2, 9),
            status: 'submitted', // submitted, analyzing, approved, rejected
            timestamp: new Date().toISOString(),
            ...claimData
        };
        setClaims((prev) => [newClaim, ...prev]);
        return newClaim;
    };

    const updateClaimStatus = (id, status, analysis = null) => {
        setClaims(prev => prev.map(claim =>
            claim.id === id
                ? { ...claim, status, ...(analysis ? { analysis } : {}) }
                : claim
        ));
    };

    return (
        <AppContext.Provider value={{
            userRole,
            setUserRole,
            claims,
            addClaim,
            updateClaimStatus
        }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    return useContext(AppContext);
}
