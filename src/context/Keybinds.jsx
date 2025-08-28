import { createContext, useState, useEffect } from "react";

export const DEFAULT_KEYBINDS = {
    playerOne: {
        power: 'q',
        forehand: 'w',
        serve: 'e',
        backhand: 'a',
        slice: 's',
        volley: 'd'

    },
    playerTwo: {
        power: 'u',
        forehand: 'i',
        serve: 'o',
        backhand: 'j',
        slice: 'k',
        volley: 'l',
        cheat: 'p' // Hidden cheat

    }

}

export const KeybindsContext = createContext();

export function KeybindsProvider({ children }) {
    const [keybinds, setKeybinds] = useState(() => {
        const savedKeybinds = localStorage.getItem('keybinds');
        return savedKeybinds ? JSON.parse(savedKeybinds) : DEFAULT_KEYBINDS;
    });

    useEffect(() => {
        localStorage.setItem('keybinds', JSON.stringify(keybinds));
    }, [keybinds]);

    const resetKeybinds = () => {
        console.log("Player binds have been reset");
        setKeybinds(DEFAULT_KEYBINDS);
    }

const changeBind = (player, action, value) => {
    setKeybinds(prevKeybinds => {
        const inUse = new Set([
            ...Object.values(prevKeybinds.playerOne),
            ...Object.values(prevKeybinds.playerTwo),
        ])

        if(inUse.has(value)) {
            console.log(`Keybind with: ${value} is already in use!`);
            return prevKeybinds;
        }

        const updatedKeybinds = { ...prevKeybinds };

        if (player === 'PlayerOne') {
            updatedKeybinds.playerOne = {
                ...updatedKeybinds.playerOne,
                [action]: value
            };
        } else if (player === 'PlayerTwo') {
            updatedKeybinds.playerTwo = {
                ...updatedKeybinds.playerTwo,
                [action] : value
            }
        }

        return updatedKeybinds;
    });
};


    return (
        <KeybindsContext.Provider value={{ keybinds, setKeybinds, resetKeybinds, changeBind }}>
            {children}
        </KeybindsContext.Provider>
    );
}