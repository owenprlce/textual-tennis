import { createContext, useState, useEffect, useContext } from "react";
import { ArchetypesContext } from "./Archetypes";

export const PlayersContext = createContext();

export function PlayersProvider({ children }) {
    const { archetypes } = useContext(ArchetypesContext);

    const DEFAULT_PLAYERS = [{
        name: "Novak Djokovic",
        header: { picture: "https://a.espncdn.com/combiner/i?img=/i/headshots/tennis/players/full/296.png", color: archetypes.mastermind.color, border: archetypes.mastermind.border },
        archetype: "The Mastermind",
        stats: { power: 2, serve: 8, forehand: 9, backhand: 7, slice: 7, volley: 8 },
        score: { points: 0, games: 0, sets: 0 },
        status: "available",
    },
    {
        name: "Carlos Alcaraz",
        header: { picture: "https://a.espncdn.com/combiner/i?img=/i/headshots/tennis/players/full/3782.png", color: archetypes.grinder.color, border: archetypes.grinder.border },
        archetype: "The Grinder",
        stats: { power: 5, serve: 6, forehand: 9, backhand: 8, slice: 9, volley: 10 },
        score: { points: 0, games: 0, sets: 0 },
        status: "available",
    },
    {
        name: "Jannik Sinner",
        header: { picture: "https://a.espncdn.com/combiner/i?img=/i/headshots/tennis/players/full/3623.png", color: archetypes.blitz.color, border: archetypes.blitz.border },
        archetype: "The Blitz",
        stats: { power: 7, serve: 6, forehand: 6, backhand: 7, slice: 7, volley: 3 },
        score: { points: 0, games: 0, sets: 0 },
        status: "available",
    },
    {
        name: "Andrey Rublev",
        header: { picture: "https://a.espncdn.com/combiner/i?img=/i/headshots/tennis/players/full/2642.png&w=350&h=254", color: archetypes.striker.color, border: archetypes.striker.border },
        archetype: "The Striker",
        stats: { power: 2, serve: 9, forehand: 6, backhand: 8, slice: 4, volley: 5 },
        score: { points: 0, games: 0, sets: 0 },
        status: "available"
    },];

    const [players, setPlayers] = useState(() => {
        const savedPlayers = localStorage.getItem('players');
        return savedPlayers ? JSON.parse(savedPlayers) : DEFAULT_PLAYERS;
    });

    useEffect(() => {
        if (players.length === 0) {
            setPlayers(DEFAULT_PLAYERS);
        }
    }, [players, DEFAULT_PLAYERS])

    useEffect(() => {
        localStorage.setItem('players', JSON.stringify(players));
    }, [players]);

    const resetAllPlayers = () => {
        console.log("Players have been reset");
        setPlayers([]);
    }

    return (
        <PlayersContext.Provider value={{ players, setPlayers, resetAllPlayers }}>
            {children}
        </PlayersContext.Provider>
    );
}