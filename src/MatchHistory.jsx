import { useState, useContext, useEffect } from "react";
import { MatchesContext } from "./context/Matches";

function MatchHistory() {

    const { matches, setMatches } = useContext(MatchesContext);

    const [view, setView] = useState('Finished');
    const [expanded, setExpanded] = useState([]);
    const [expandedGames, setExpandedGames] = useState([]);
    const [hoverGameId, setHoverGameId] = useState([]);


    function removeMatch(id) {
        let filteredMatch = matches.filter(match => match.match_id != id);
        setMatches([...filteredMatch]);
    }

    function determineExpandable(id) {
        if (expanded.includes(id)) {
            setExpanded(expanded.filter(existingId => existingId !== id));

        } else {
            setExpanded([...expanded, id]);
        }
    }

    function determineExpandableSet(index) {
        if (expandedGames.includes(index)) {
            setExpandedGames(expandedGames.filter(existingId => existingId !== index));
        } else {
            setExpandedGames([...expandedGames, index]);
        }
    }
    function hoverOverGame(id) {
        if (hoverGameId.includes(id)) {
            setHoverGameId(hoverGameId.filter(existingId => existingId !== id));
        } else {
            setHoverGameId([...hoverGameId, id]);
        }
    }

    useEffect(() => {
        console.log(expanded);
    }, [expanded])

    return (
        <>

            <div className="fixed">
                <ViewButton view={view} setView={setView} />

                <div className="h-screen w-screen">{view === 'Finished' ? (
                    <ul className="flex flex-col justify-start items-center m-auto h-full w-7/12 p-4 bg-zinc-300 shadow-2xl overflow-scroll hide-scrollbar">
                        {matches
                            .filter(match => match.status === 'finished')
                            .map(match => (
                                <div key={match.match_id} className={`relative flex flex-col w-9/12 mt-8 rounded-3xl shadow-xl bg-white`}>
                                    <div className="flex flex-row justify-evenly items-center bg-zinc-100 shadow-lg rounded-xl w-9/12 h-[150px] m-4">
                                        <div className="flex flex-col justify-center items-center">
                                            <div>
                                                {match.winner === match.players.playerOne.name ? (
                                                    <div className="relative">
                                                        <div style={{ backgroundImage: `linear-gradient(to bottom, ${match.players.playerOne.color}, ${match.players.playerOne.border})` }} className="size-28 rounded-full overflow-hidden">
                                                            <img className="object-cover w-full h-full" src={match.players.playerOne.picture} />
                                                        </div>
                                                        <div className="scale-[1.75] absolute bottom-0 right-0 rotate-[18deg]">🏆</div>
                                                    </div>
                                                ) : (
                                                    <div style={{ backgroundImage: `linear-gradient(to bottom, ${match.players.playerOne.color}, ${match.players.playerOne.border})` }} className="size-28 rounded-full overflow-hidden">
                                                        <img className="object-cover w-full h-full" src={match.players.playerOne.picture} />
                                                    </div>
                                                )}
                                            </div>
                                            <div className="text-xl italic mt-2 text-zinc-700">{match.players.playerOne.name}
                                            </div>
                                        </div>
                                        <div className="text-xl italic mt-2 text-zinc-700">{`${match.players.playerOne.score.sets} - ${match.players.playerTwo.score.sets}`}</div>
                                        <div className="flex flex-col justify-center items-center">
                                            <div>
                                                {match.winner === match.players.playerTwo.name ? (
                                                    <div className="relative">
                                                        <div style={{ backgroundImage: `linear-gradient(to bottom, ${match.players.playerTwo.color}, ${match.players.playerTwo.border})` }} className="size-28 rounded-full overflow-hidden">
                                                            <img className="object-cover w-full h-full" src={match.players.playerTwo.picture} />
                                                        </div>
                                                        <div className="scale-[1.75] absolute bottom-0 right-0 rotate-[18deg]">🏆</div>
                                                    </div>
                                                ) : (
                                                    <div style={{ backgroundImage: `linear-gradient(to bottom, ${match.players.playerTwo.color}, ${match.players.playerTwo.border})` }} className="size-28 rounded-full overflow-hidden">
                                                        <img className="object-cover w-full h-full" src={match.players.playerTwo.picture} />
                                                    </div>
                                                )}</div>
                                            <div className="text-xl italic mt-2 text-zinc-700">{match.players.playerTwo.name}
                                            </div>
                                        </div>
                                        <div onClick={() => removeMatch(match.match_id)} className="absolute right-0 top-0 flex justify-center items-center size-16 m-4 p-4 bg-zinc-100 rounded-xl shadow-lg history-btn">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"></path></svg>
                                        </div>
                                    </div>

                                    <div className={`transition-all duration-700 ease-in-out overflow-hidden ${expanded.includes(match.match_id) ? 'min-h-[400px] p-4' : 'max-h-[1000px] p-0'}`}>{expanded.includes(match.match_id) && match.match_recap?.sets ? (

                                        <div>
                                            <div className="p-2">

                                                <p className="text-left mb-4 underline">Match Highlights</p>

                                                <div className="flex flex-col gap-1">
                                                    {match.match_recap.highlights.map((highlight, index) => (
                                                        <p key={index} className="text-black text-left not-italic">{highlight}</p>
                                                    ))}
                                                </div>

                                            </div>

                                            <div>
                                                <ul className="flex flex-col gap-y-8 mt-8 w-11/12">
                                                    {Object.entries(match.match_recap.sets).map(([setIndex, setData], idx) => (
                                                        <div key={idx} className={`flex justify-center items-center transition-all duration-700 ease-in-out overflow-hidden bg-zinc-100 shadow-xl rounded-xl w-full  ${expandedGames.includes(`${match.match_id}${setIndex}`) ? 'min-h-[200px] border-zinc-100 border-2 overflow-scroll hide-scrollbar' : 'p-0'}`}>


                                                            <div className={`w-full ${expandedGames.includes(`${match.match_id}${setIndex}`) ? 'bg-zinc-100' : 'bg-zinc-100'}`}>{expandedGames.includes(`${match.match_id}${setIndex}`) ?
                                                                (
                                                                    <div className={`relative transition-all duration-700 ease-in-out overflow-hidden rounded-xl ${expandedGames.includes(`${match.match_id}${setIndex}`) ? 'min-h-[200px] p-4 overflow-scroll hide-scrollbar' : 'p-0'}`}>
                                                                        <div className={`p-4 mb-4`}>
                                                                            <div className="flex flex-col">
                                                                                <p className="text-left underline mb-4">Winner</p>
                                                                                <p className="text-left not-italic text-black">{setData.winner}</p>
                                                                            </div>



                                                                        </div>

                                                                        <div className="p-4">
                                                                            <ul className="grid grid-cols-3 gap-4">
                                                                                {Object.entries(setData.games).map(([gameIndex, gameData], idx) => (
                                                                                    <div 
                                                                                        onMouseEnter={() => hoverOverGame(`${setIndex}${gameIndex}`)} 
                                                                                        onMouseLeave={() => hoverOverGame(`${setIndex}${gameIndex}`)} 
                                                                                        className={`transform flex justify-center items-center bg-zinc-200 h-24 w-full rounded-xl
                                                                                                    ${hoverGameId.includes(`${setIndex}${gameIndex}`) ? 'ease-out scale-95 duration-500' : ''}`}
                                                                                        key={`${match.match_id}${gameIndex}`}>
                                                                                        
                                                                                        {
                                                                                        hoverGameId.includes(`${setIndex}${gameIndex}`) ? (
                                                                                            <p>{gameData.winner}</p>
                                                                                            
                                                                                        ) : (
                                                                                            <p>{`Game ${idx + 1}`}</p>
                                                                                            
                                                                                        )
                                                                                    }</div>
                                                                                ))}
                                                                            </ul>
                                                                        </div>

                                                                        <div className="absolute top-0 right-0 p-2">
                                                                            <div onClick={() => determineExpandableSet(`${match.match_id}${setIndex}`)} className="size-16 drop-down flex justify-center items-center">
                                                                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#000000" viewBox="0 0 256 256"><path d="M213.66,53.66,163.31,104H192a8,8,0,0,1,0,16H144a8,8,0,0,1-8-8V64a8,8,0,0,1,16,0V92.69l50.34-50.35a8,8,0,0,1,11.32,11.32ZM112,136H64a8,8,0,0,0,0,16H92.69L42.34,202.34a8,8,0,0,0,11.32,11.32L104,163.31V192a8,8,0,0,0,16,0V144A8,8,0,0,0,112,136Z"></path></svg>
                                                                            </div>
                                                                        </div>



                                                                    </div>

                                                                ) : (
                                                                    <div className="transition-all duration-500 ease-out">
                                                                        <div className="flex flex-row items-center justify-between" key={setIndex}>
                                                                            <div className="p-4"><p className="text-2xl">{`Set ${idx + 1}`}</p></div>
                                                                            <div className="p-4">
                                                                                <div onClick={() => determineExpandableSet(`${match.match_id}${setIndex}`)} className="flex justify-center items-center size-16 drop-down">
                                                                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#000000" viewBox="0 0 256 256"><path d="M216,48V96a8,8,0,0,1-16,0V67.31l-50.34,50.35a8,8,0,0,1-11.32-11.32L188.69,56H160a8,8,0,0,1,0-16h48A8,8,0,0,1,216,48ZM106.34,138.34,56,188.69V160a8,8,0,0,0-16,0v48a8,8,0,0,0,8,8H96a8,8,0,0,0,0-16H67.31l50.35-50.34a8,8,0,0,0-11.32-11.32Z"></path></svg>
                                                                                </div>
                                                                            </div>
                                                                        </div>


                                                                    </div>
                                                                )}</div>



                                                        </div>
                                                    ))}
                                                </ul>
                                            </div>

                                            <div onClick={() => determineExpandable(match.match_id)} className="absolute right-0 bottom-0 flex justify-center items-center size-16 m-4 p-4 bg-zinc-100 rounded-xl shadow-lg history-btn">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"></path></svg>
                                            </div>

                                        </div>

                                    ) : (
                                        <div onClick={() => determineExpandable(match.match_id)} className="absolute right-0 bottom-0 flex justify-center items-center size-16 m-4 p-4 bg-zinc-100 rounded-xl shadow-lg history-btn">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"></path></svg>
                                        </div>

                                    )}
                                    </div>
                                </div>
                            ))
                        }
                    </ul>
                ) : (
                    <ul className="flex flex-col justify-start items-center m-auto h-full p-4 w-7/12 bg-zinc-300 shadow-2xl overflow-scroll hide-scrollbar">
                        {matches
                            .filter(match => match.status === 'paused')
                            .map(match => (
                                <div key={match.match_id} className={`relative flex flex-col w-9/12 mt-8 rounded-3xl shadow-xl bg-white`}>
                                    <div className="flex flex-row justify-evenly items-center bg-zinc-100 shadow-lg rounded-xl w-9/12 h-[150px] m-4">
                                        <div className="flex flex-col justify-center items-center">
                                            <div>
                                                {match.winner === match.players.playerOne.name ? (
                                                    <div className="relative">
                                                        <div style={{ backgroundImage: `linear-gradient(to bottom, ${match.players.playerOne.color}, ${match.players.playerOne.border})` }} className="size-28 rounded-full overflow-hidden">
                                                            <img className="object-cover w-full h-full" src={match.players.playerOne.picture} />
                                                        </div>
                                                        <div className="scale-[1.75] absolute bottom-0 right-0 rotate-[18deg]">🏆</div>
                                                    </div>
                                                ) : (
                                                    <div style={{ backgroundImage: `linear-gradient(to bottom, ${match.players.playerOne.color}, ${match.players.playerOne.border})` }} className="size-28 rounded-full overflow-hidden">
                                                        <img className="object-cover w-full h-full" src={match.players.playerOne.picture} />
                                                    </div>
                                                )}
                                            </div>
                                            <div className="text-xl italic mt-2 text-zinc-700">{match.players.playerOne.name}
                                            </div>
                                        </div>
                                        <div className="text-xl italic mt-2 text-zinc-700">{`${match.players.playerOne.score.sets} - ${match.players.playerTwo.score.sets}`}</div>
                                        <div className="flex flex-col justify-center items-center">
                                            <div>
                                                {match.winner === match.players.playerTwo.name ? (
                                                    <div className="relative">
                                                        <div style={{ backgroundImage: `linear-gradient(to bottom, ${match.players.playerTwo.color}, ${match.players.playerTwo.border})` }} className="size-28 rounded-full overflow-hidden">
                                                            <img className="object-cover w-full h-full" src={match.players.playerTwo.picture} />
                                                        </div>
                                                        <div className="scale-[1.75] absolute bottom-0 right-0 rotate-[18deg]">🏆</div>
                                                    </div>
                                                ) : (
                                                    <div style={{ backgroundImage: `linear-gradient(to bottom, ${match.players.playerTwo.color}, ${match.players.playerTwo.border})` }} className="size-28 rounded-full overflow-hidden">
                                                        <img className="object-cover w-full h-full" src={match.players.playerTwo.picture} />
                                                    </div>
                                                )}</div>
                                            <div className="text-xl italic mt-2 text-zinc-700">{match.players.playerTwo.name}
                                            </div>
                                        </div>
                                        <div onClick={() => removeMatch(match.match_id)} className="absolute right-0 top-0 flex justify-center items-center size-16 m-4 p-4 bg-zinc-100 rounded-xl shadow-lg history-btn">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"></path></svg>
                                        </div>
                                        <div className="absolute right-0 bottom-0 flex justify-center items-center size-16 m-4 p-4 bg-zinc-100 rounded-xl shadow-lg history-btn">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z"></path></svg>
                                        </div>

                                    </div>
                                </div>
                            ))
                        }
                    </ul>
                )}</div>
            </div>
        </>
    )
}

function ViewButton({ view, setView }) {

    const changeView = () => {
        setView(view === 'Finished' ? 'Paused' : 'Finished');
    }

    return (
        <div onClick={changeView} className="change-history">
            {
                view === 'Finished' ?
                    (
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"></path></svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M200,32H160a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm0,176H160V48h40ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Zm0,176H56V48H96Z"></path></svg>
                    )

            }
        </div>
    )
}

export default MatchHistory;