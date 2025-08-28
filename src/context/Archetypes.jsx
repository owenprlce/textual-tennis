import { createContext, useState, useEffect } from "react";

export const DEFAULT_ARCHETYPES = {
    mastermind: {
        color: "#4ade80",   
        border: "#166534" 
    },

    grinder: {
        color: "#818cf8",   
        border: "#3730a3" 
    },

    blitz: {
        color: "#fbbf24",
        border: "#92400e"
    },

    striker: {
        color: "#f43f5e",
        border: "#881337"
    }
};

export const ArchetypesContext = createContext();

export function ArchetypesProvider({ children }) {
    const [archetypes, setArchetypes] = useState(() => {
        const savedArchetypes = localStorage.getItem('archetypes');
        return savedArchetypes ? JSON.parse(savedArchetypes) : DEFAULT_ARCHETYPES
    });

    useEffect(() => {
        localStorage.setItem('archetypes', JSON.stringify(archetypes));
    }, [archetypes]);

    return (
        <ArchetypesContext.Provider value={{ archetypes, setArchetypes }}>
            {children}
        </ArchetypesContext.Provider>
    );
}