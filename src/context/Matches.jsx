import { createContext, useState, useEffect } from "react";

export const MatchesContext = createContext();

export function MatchesProvider({ children }) {
    const [matches, setMatches] = useState(() => {
        const savedMatches = localStorage.getItem('matches');
        return savedMatches ? JSON.parse(savedMatches) : [
            {
                match_id: "74ed549a-ca23-45bf-bf31-498aa6dadc6a",
                players: {
                    playerOne: {
                        name: "Carlos Alcaraz",
                        picture: "https://a.espncdn.com/combiner/i?img=/i/headshots/tennis/players/full/3782.png",
                        color: "#818cf8",
                        border: "#3730a3",
                        score: {
                            points: 0,
                            games: 0,
                            sets: 1
                        }
                    },
                    playerTwo: {
                        name: "Andrey Rublev",
                        picture: "https://a.espncdn.com/combiner/i?img=/i/headshots/tennis/players/full/2642.png&w=350&h=254",
                        color: "#f43f5e",
                        border: "#881337",
                        score: {
                            points: 0,
                            games: 0,
                            sets: 2
                        }
                    }
                },
                match_recap: {
                    winner: "Andrey Rublev",
                    highlights: ["Impossible Strike by Andrey Rublev", "Miraculous Save by Carlos Alcaraz", "Perfect Ace by Andrey Rublev"],
                    sets: {
                        set1: {
                            winner: 'Carlos Alcaraz',
                            top3: ['Strong serve', 'Deep return', 'Quick volley'],
                            games: {
                                game1: {
                                    winner: "Carlos Alcaraz"
                                },
                                game2: {
                                    winner: "Andrey Rublev"
                                },
                                game3: {
                                    winner: "Carlos Alcaraz"
                                },
                                game4: {
                                    winner: "Andrey Rublev"
                                },
                                game5: {
                                    winner: "Carlos Alcaraz"
                                },

                            }
                        },
                        set2: {
                            winner: 'Andrey Rublev',
                            top3: ['Long rally', 'Powerful forehand', 'Solid defense'],
                            games: {
                                game1: {
                                    winner: "Carlos Alcaraz"
                                },
                                game2: {
                                    winner: "Andrey Rublev"
                                },
                                game3: {
                                    winner: "Carlos Alcaraz"
                                },
                            }
                            
                        },
                        set3: {
                            winner: 'Andrey Rublev',
                            top3: ['Ace!', 'Cross-court backhand', 'Lob winner'],
                            games: {
                                game1: {
                                    winner: "Carlos Alcaraz"
                                },
                                game2: {
                                    winner: "Andrey Rublev"
                                },
                                game3: {
                                    winner: "Andrey Rublev"
                                },
                            }
                        
                        }
                    }


                },
                stadium: null,
                tournament: null,
                winner: "Andrey Rublev",
                status: "finished"
            },
            {
                match_id: "7d67b3d4-1e78-4b30-a6a8-092150369905",
                players: {
                    playerOne: {
                        name: "Novak Djokovic",
                        picture: "https://a.espncdn.com/combiner/i?img=/i/headshots/tennis/players/full/296.png",
                        color: "#4ade80",
                        border: "#166534",
                        score: {
                            points: 15,
                            games: 0,
                            sets: 2
                        }
                    },
                    playerTwo: {
                        name: "Andrey Rublev",
                        picture: "https://a.espncdn.com/combiner/i?img=/i/headshots/tennis/players/full/2642.png&w=350&h=254",
                        color: "#f43f5e",
                        border: "#881337",
                        score: {
                            "points": 0,
                            games: 4,
                            sets: 1
                        }
                    }
                },
                match_recap: {
                    winner: "Andrey Rublev",
                    highlights: ["Deadly Lob by Andrey Rublev", "Voracious Volley by Novak Djokovic", "Superb Slice by Andrey Rublev"],
                    sets: {
                        set1: {
                            winner: 'Novak Djokovic',
                            top3: ['Strong serve', 'Deep return', 'Quick volley'],
                            games: {
                                game1: {
                                    winner: "Novak Djokovic"
                                },
                                game2: {
                                    winner: "Andrey Rublev"
                                },
                                game3: {
                                    winner: "Novak Djokovic"
                                },

                            }
                        },
                        set2: {
                            winner: 'Andrey Rublev',
                            top3: ['Long rally', 'Powerful forehand', 'Solid defense'],
                            games: {
                                game1: {
                                    winner: "Andrey Rublev"
                                },
                                game2: {
                                    winner: "Andrey Rublev"
                                },
                                game3: {
                                    winner: "Novak Djokovic"
                                },

                            }
                            
                        },
                        set3: {
                            winner: 'Andrey Rublev',
                            top3: ['Ace!', 'Cross-court backhand', 'Lob winner'],
                            games: {
                                game1: {
                                    winner: "Andrey Rublev"
                                },
                                game2: {
                                    winner: "Andrey Rublev"
                                },
                                game3: {
                                    winner: "Andrey Rublev"
                                },

                            }
                        }
                    }


                },
                stadium: null,
                tournament: null,
                winner: "Novak Djokovic",
                status: "finished"
            },

            {
                match_id: "c1f823d4-d7a6-4b45-8e2b-a3e8378f8b77",
                players: {
                    playerOne: {
                        name: "Jannik Sinner",
                        picture: "https://a.espncdn.com/combiner/i?img=/i/headshots/tennis/players/full/3623.png",
                        color: "#fbbf24",
                        border: "#92400e",
                        score: {
                            points: 0,
                            games: 6,
                            sets: 2
                        }
                    },
                    playerTwo: {
                        name: "Novak Djokovic",
                        picture: "https://a.espncdn.com/combiner/i?img=/i/headshots/tennis/players/full/296.png",
                        color: "#4ade80",
                        border: "#166534",
                        score: {
                            points: 30,
                            games: 4,
                            sets: 1
                        }
                    }
                },
                match_recap: {
                    winner: "Jannik Sinner",
                    highlights: ["Sliding Forehand Winner by Jannik Sinner", "Unreturnable Serve by Novak Djokovic", "Amazing Drop Shot by Jannik Sinner"],
                    sets: {
                        set1: {
                            winner: "Novak Djokovic",
                            top3: ["Ace", "Baseline Rally", "Net Play"],
                            games: {
                                game1: {
                                    winner: "Novak Djokovic"
                                },
                                game2: {
                                    winner: "Jannik Sinner"
                                },
                                game3: {
                                    winner: "Novak Djokovic"
                                },

                            }
                        },
                        set2: {
                            winner: "Jannik Sinner",
                            top3: ["Powerful forehand", "Defensive backhand", "Topspin winner"],
                            games: {
                                game1: {
                                    winner: "Jannik Sinner"
                                },
                                game2: {
                                    winner: "Jannik Sinner"
                                },
                                game3: {
                                    winner: "Novak Djokovic"
                                },

                            }
                        },
                        set3: {
                            winner: "Jannik Sinner",
                            top3: ["Cross-court shot", "Inside-out forehand", "Flat backhand pass"],
                            games: {
                                game1: {
                                    winner: "Novak Djokovic"
                                },
                                game2: {
                                    winner: "Novak Djokovic"
                                },
                                game3: {
                                    winner: "Novak Djokovic"
                                },
                            }
                        }
                    }
                },
                stadium: null,
                tournament: null,
                winner: "Jannik Sinner",
                status: "finished"
            },
            {
                match_id: "8e76f1b9-bb14-45c4-9802-3e8df5679c7b",
                players: {
                    playerOne: {
                        name: "Carlos Alcaraz",
                        picture: "https://a.espncdn.com/combiner/i?img=/i/headshots/tennis/players/full/3782.png",
                        color: "#818cf8",
                        border: "#3730a3",
                        score: {
                            points: 15,
                            games: 2,
                            sets: 1
                        }
                    },
                    playerTwo: {
                        name: "Jannik Sinner",
                        picture: "https://a.espncdn.com/combiner/i?img=/i/headshots/tennis/players/full/3623.png",
                        color: "#fbbf24",
                        border: "#92400e",
                        score: {
                            points: 30,
                            games: 3,
                            sets: 1
                        }
                    }
                },
                match_recap: {
                    winner: null,
                    highlights: ["Brilliant Rally by Jannik Sinner", "Net Charge by Carlos Alcaraz", "Sliding Backhand Save by Carlos Alcaraz"],
                    sets: {
                        set1: {
                            winner: "Carlos Alcaraz",
                            top3: ["Strong forehand", "Overhead smash", "Sharp angle pass"],
                            games: {
                                game1: {
                                    winner: "Carlos Alcaraz"
                                }
                            },
                            
                        },
                        set2: {
                            winner: "Jannik Sinner",
                            top3: ["Precise backhand", "Net control", "Big serve"],
                            games: {
                                game1: {
                                    winner: "Jannik Sinner"
                                }
                            },
                        },
                    }
                },
                stadium: null,
                tournament: null,
                winner: null,
                status: "paused"
            },
            {
                match_id: "97b21c39-d660-460a-b7db-37de73ed5d87",
                players: {
                    playerOne: {
                        name: "Andrey Rublev",
                        picture: "https://a.espncdn.com/combiner/i?img=/i/headshots/tennis/players/full/2642.png&w=350&h=254",
                        color: "#f43f5e",
                        border: "#881337",
                        score: {
                            points: 0,
                            games: 1,
                            sets: 0
                        }
                    },
                    playerTwo: {
                        name: "Novak Djokovic",
                        picture: "https://a.espncdn.com/combiner/i?img=/i/headshots/tennis/players/full/296.png",
                        color: "#4ade80",
                        border: "#166534",
                        score: {
                            points: 40,
                            games: 2,
                            sets: 1
                        }
                    }
                },
                match_recap: {
                    winner: null,
                    highlights: ["Stunning Return Winner by Novak Djokovic", "Backhand Down-the-Line by Andrey Rublev", "Lucky Doink-Shot by Andrey Rublev"],
                    sets: {
                        set1: {
                            winner: "Novak Djokovic",
                            top3: ["Forehand drive", "Ace down the T", "Passing shot"],
                            games: {
                                game1: {
                                    winner: "Novak Djokovic"
                                },
                                game2: {
                                    winner: "Andrey Rublev"
                                },
                                game3: {
                                    winner: "Novak Djokovic"
                                },
                            }
                        },
                    }
                },
                stadium: null,
                tournament: null,
                winner: null,
                status: "paused"
            }
        ];
    });

    useEffect(() => {
        localStorage.setItem('matches', JSON.stringify(matches));
    }, [matches]);

    return (
        <MatchesContext.Provider value={{ matches, setMatches }}>
            {children}
        </MatchesContext.Provider>
    );
}