import { useContext, useEffect, useRef, useState } from 'react';
import { KeybindsContext } from './context/Keybinds'
import { PlayersContext } from './context/Players';
import { ArchetypesContext } from './context/Archetypes';
import { MatchesContext } from './context/Matches';


function Start() {
	const { players } = useContext(PlayersContext);
	const [playerOne, setPlayerOne] = useState(null);
	const [playerTwo, setPlayerTwo] = useState(null);
	const [playerList, setPlayerList] = useState(players);

	const [isVisible, setIsVisible] = useState(true);
	const [fadeOut, setFadeout] = useState(true);
	const [slide, setSlide] = useState(false);

	const [animation, setAnimation] = useState(false);
	const [battleAnimation, setBattleAnimation] = useState(false);
	const [animationOne, setAnimationOne] = useState(false);
	const [animationTwo, setAnimationTwo] = useState(false);
	const [animationText, setAnimationText] = useState(false);
	const [startFadeOut, setStartFadeOut] = useState(false);
	const [startFadeIn, setStartFadeIn] = useState(false);
	const [finishAnimation, setFinishAnimation] = useState(undefined);

	const handlePlayerSelect = (playerName) => {
		if (playerList[playerName].status === "not-available") return;

		if (!playerOne) {
			setPlayerOne({ name: playerName, ...playerList[playerName] });
		} else if (!playerTwo && playerOne.name !== playerName) {
			setPlayerTwo({ name: playerName, ...playerList[playerName] });
		}

		setPlayerList(prev => ({
			...prev,
			[playerName]: {
				...prev[playerName],
				status: "not-available"
			}
		}));
	};

	useEffect(() => {

		if (playerOne) {
			setIsVisible(true);
			setFadeout(true);
		}

		const opacityTimeout = setTimeout(() => {
			setFadeout(false);
		}, 1300);

		const timeout = setTimeout(() => {
			setIsVisible(false);
		}, 1800);


		return () => { clearTimeout(opacityTimeout); clearTimeout(timeout); };
	}, [playerOne]);

	useEffect(() => {
		if (playerOne) {
			setSlide(false);
		}

		const slideTimeout = setTimeout(() => {
			setSlide(true);
		}, 100)

		return () => { clearTimeout(slideTimeout); }
	}, [playerOne])

	useEffect(() => {
		if (playerOne && playerTwo) {
			setAnimation(true);
		}
	}, [playerOne, playerTwo])

	// Staggered useEffects for StartGame intro animation
	useEffect(() => {

		if (animation && !battleAnimation) {
			const animOne = setTimeout(() => {
				setAnimationOne(true);
			}, 800)

			const animTwo = setTimeout(() => {
				setAnimationTwo(true);
			}, 1200)


			const animText = setTimeout(() => {
				setAnimationText(true);
			}, 1700)

			const animFinish = setTimeout(() => {
				setFinishAnimation(true);
			}, 2000)

			const finishAnimScale = setTimeout(() => {
				setFinishAnimation(false);
			}, 2500)

			const startFade = setTimeout(() => {
				setStartFadeOut(true);
			}, 3000)

			const fade = setTimeout(() => {
				setBattleAnimation(true);
			}, 3500)

			return () => {
				clearTimeout(animOne); clearTimeout(animTwo); clearTimeout(animFinish);
				clearTimeout(animText); clearTimeout(finishAnimScale); clearTimeout(startFade);
				clearTimeout(fade);
			}
		}


	}, [animation])

	useEffect(() => {
		const fadeIn = setTimeout(() => {
			setStartFadeIn(true);
		}, 3501)

		const reset = setTimeout(() => {
			setStartFadeOut(false);
		}, 4001)

		return () => {
			clearTimeout(fadeIn); clearTimeout(reset)
		}

	}, [battleAnimation])



	return (
		<div className='fixed flex justify-center items-center h-screen w-screen'>

			{(playerOne && playerTwo) ? (
				<div>
					{battleAnimation ? (
						<div className={`${startFadeIn ? 'transition ease-in duration-500 opacity-100' : 'opacity-0'}`}>
							<StartGame playerOne={playerOne} playerTwo={playerTwo} />
						</div>

					) : (
						<div className='flex justify-center items-center z-10 h-screen w-screen'>
							<div
								style={{ backgroundImage: `linear-gradient(to bottom, ${playerOne.header.color}, ${playerTwo.header.color})` }}
								className={`flex justify-center items-center w-5/6 h-5/6 relative rounded-2xl 
									${startFadeOut ? 'transition ease-out duration-500 opacity-0' : 'opacity-100'}`
								}>

								<div className={`absolute transform transition-transform top-0 z-0
										${animationOne ? 'ease-out duration-700 -translate-x-0 translate-y-48' : '-translate-x-full translate-y-full'}
										${finishAnimation ? 'transition-all ease-out scale-105 duration-1000' : ''}`}>

									{animationOne &&
										<OpponentCard
											name={playerOne.name}
											image={playerOne.header.picture}
											color={playerOne.header.color}
											border={playerOne.header.border} />
									}
								</div>
								<div className={`absolute transform transition-transform bottom-0 z-0
										${animationTwo ? 'ease-out duration-700 translate-x-0 -translate-y-48' : 'translate-x-full -translate-y-full'}
										${finishAnimation ? 'transition-all ease-out scale-105 duration-1000' : ''}`}>

									{animationTwo &&
										<OpponentCard
											name={playerTwo.name}
											image={playerTwo.header.picture}
											color={playerTwo.header.color}
											border={playerTwo.header.border} />
									}
								</div>
								<div>
									{animationText &&
										<div className={`${finishAnimation ? 'transition-all ease-out scale-125 duration-1000' : ''}`}>
											<p className='text-6xl text-black'>vs.</p>
										</div>
									}
								</div>
							</div>

						</div>
					)}
				</div>

			) : (
				<div className='flex items-center justify-center m-auto w-full h-full rounded-2xl bg-zinc-300'>
					<SelectPlayerModule players={playerList} onSelect={handlePlayerSelect} />
				</div>
			)}


			<div className={`absolute z-10 bg-zinc-300 w-screen
			${fadeOut ? 'opacity-100' : 'transition duration-700 bg-white opacity-0'}`}>{isVisible && (

					<h1 className={`flex justify-center items-center w-screen h-screen text-9xl italic text-zinc-700
								transition-transform duration-700 ease-in-out
								${playerOne ? (slide ? 'translate-x-0' : 'translate-x-full') : (slide ? 'translate-x-0' : '-translate-x-full')}
								`}>
						{playerOne ? "Select Player 2" : "Select Player 1"}
					</h1>
				)}
			</div>
		</div>
	);
}

function OpponentCard({ name, image, color, border }) {
	return (
		<div className={`flex flex-row justify-evenly items-center gap-32 w-[650px] h-[200px] bg-white rounded-full`}>
			<div>
				<p className='text-5xl text-black'>{name}</p>
			</div>
			<div style={{ backgroundImage: `linear-gradient(to bottom, ${color}, ${border})` }} className='flex justify-center items-center w-48 h-48 overflow-hidden rounded-full'>
				<img className='object-cover w-full h-full mt-2' src={image} alt={`alt for: ${image}`}></img>
			</div>
		</div>
	)
}

function SelectPlayerModule({ players, onSelect }) {
	const { archetypes } = useContext(ArchetypesContext);

	const [playerCount, setPlayerCount] = useState(null);

	const getStyling = (archetypeColor) => {
		const archetype = Object.values(archetypes).find(prev => prev.color === archetypeColor);
		if (!archetype) {
			return;
		}

		return {
			background: `linear-gradient(to bottom, ${archetype.color}, ${archetype.border})`,
			borderColor: archetype.border,
			borderWidth: '3px'
		};
	}

	useState(() => {
		let length = players.length;
		setPlayerCount(length);
	}, [])

	return (
		<div className={`flex justify-center items-center rounded-2xl shadow-2xl w-5/6 bg-white
				${playerCount > 8 ? 'h-5/6' : playerCount > 4 ? 'h-auto' : 'h-auto'}`}>


			<ul className={`grid grid-cols-4 w-full h-full justify-items-center
								${playerCount > 8 ? 'overflow-scroll hide-scrollbar py-6 gap-y-16' : 'py-6 gap-y-16'}`}>
				{Object.entries(players).map(([name, value], index) => (
					<div
						key={index}
						style={getStyling(value.header.color)}
						className={`player-card w-10/12 ${value.status === "not-available" ? "pointer-events-none opacity-20" : ""}`}
						onClick={() => onSelect(name)}
					>
						<PlayerCard
							name={value.name}
							archetype={value.archetype}
							image={value.header.picture}
							serve={value.stats.serve}
							forehand={value.stats.forehand}
							backhand={value.stats.backhand}
							slice={value.stats.slice}
							power={value.stats.power}
							color={value.header.color}
							border={value.header.border}
						/>
					</div>
				))}
			</ul>
		</div>
	);
}

function PlayerCard({ name, archetype, image, serve, forehand, backhand, slice, power, color, border }) {
	return (
		<div className='flex flex-col h-full w-full p-8 gap-y-8'>
			<div className="flex flex-row justify-between items-center">
				<div style={{ border: `3px solid ${border}` }} className='player-header-bubble overflow-hidden'>
					<img src={image} alt={name} className='object-cover w-full h-full mt-2' />
				</div>
				<div className='name-container'>
					<div className='max-w-[128px] font-serif truncate overflow-hidden text-ellipsis whitespace-nowrap'>{name}</div>
					<div style={{ color: `${border}` }} className=' text-xl italic'>{archetype}</div>

				</div>
			</div>

			<div className='h-full w-full'>
				<div style={{ border: `3px solid ${border}` }} className="flex flex-col justify-center items-center bg-white rounded-3xl">
					<div className='mt-4'>Serve : {serve}</div>
					<hr className='m-auto py-2 w-1/4' />
					<div className='py-2'>Forehand : {forehand}</div>
					<hr className='m-auto py-2 w-1/4' />
					<div className='py-2'>Backhand : {backhand}</div>
					<hr className='m-auto py-2 w-1/4' />
					<div className='py-2'>Slice : {slice}</div>
					<hr className='m-auto py-2 w-1/4' />
					<div className='mb-4'>Power : {power}</div>
				</div>
			</div>
		</div>
	);
}

function StartGame({ playerOne, playerTwo }) {

	const { keybinds } = useContext(KeybindsContext);
	const { matches, setMatches } = useContext(MatchesContext);

	const playerOneKey = keybinds.playerOne;
	const playerTwoKey = keybinds.playerTwo;

	const [gameStatus, setGameStatus] = useState(true);
	const [playerTurn, setPlayerTurn] = useState('');
	const [matchResult, setMatchResult] = useState({ winner: '', picture: '' })
	const [playerOneScore, setPlayerOneScore] = useState({ points: 0, games: 0, sets: 0 });
	const [playerTwoScore, setPlayerTwoScore] = useState({ points: 0, games: 0, sets: 0 });
	const [originalTurn, setOriginalTurn] = useState('');

	// Used to track match sets, games, and highlights
	const [gameCount, setGameCount] = useState(1);
	const [matchSets, setMatchSets] = useState({ sets: {} });
	const [matchGames, setMatchGames] = useState({ games: {} });
	const [matchHighlights, setMatchHighlights] = useState([]);

	const gameCounter = useRef(1);

	// match_recap: {
	// 	sets: {
	// 		set1: {
	// 			winner: "Novak Djokovic",
	// 				top3: ["Forehand drive", "Ace down the T", "Passing shot"],
	// 				games: {
	// 				game1: {
	// 					winner: "Novak Djokovic"
	// 				},
	// 				game2: {
	// 					winner: "Andrey Rublev"
	// 				},
	// 				game3: {
	// 					winner: "Novak Djokovic"
	// 				},
	// 			}
	// 		},
	// 	}
	// }

	// Determine the player turn on mount
	function turnGenerator() {
		let randTurnFloat = Math.random() ** 2;
		const playerTurn = randTurnFloat < 0.5 ? "Player One" : randTurnFloat > 0.5 ? "Player Two" : turnGenerator();
		console.log(`${playerTurn} is the first player`);
		return playerTurn;
	};

	useEffect(() => {
		let turn = turnGenerator();
		setPlayerTurn(turn);
		setOriginalTurn(turn);
	}, [])

	useEffect(() => {
		setMatchGames({});
		gameCounter.current = 1;
		console.log(matchSets);
	}, [matchSets])

	useEffect(() => {

	}, [playerOneScore.sets, playerTwoScore.sets])



	useEffect(() => {

		let gameCount = gameCounter.current;

		
		if (playerOneScore.games) {
			
			setMatchGames(prev => {
				// Implement highlight feature
				return {
					...prev,
					[`game${gameCount}`]: { winner: playerOne.name, highlights: null }
				}
			})
			
			
		} else if (playerTwoScore.games) {
			setMatchGames(prev => {
				// Implement highlight feature
				return {
					...prev,
					[`game${gameCount}`]: { winner: playerTwo.name, highlights: null }
				}
			})
		}

		gameCounter.current + 1;
	
		console.log(matchGames)
	}, [playerOneScore.games, playerTwoScore.games])

	function determinePoints(shotValue, turn) {

		let shotArray = [];

		for (let i = -shotValue; i <= shotValue; i++) {
			shotArray.push(i);
		}

		let idx = Math.floor(Math.random() * shotArray.length);
		const succesfulShot = shotArray.at(idx) > 2;


		if (turn === "Player One") {

			if (succesfulShot) {
				console.log(`${turn} made their shot`);
				setPlayerTurn("Player Two");

			} else if (!succesfulShot) {
				console.log(`${turn} missed their shot`);

				setPlayerTwoScore(prev => {
					let newPoints;
					if (prev.points === 0) {
						newPoints = 15;
					} else if (prev.points === 15) {
						newPoints = 30;
					} else if (prev.points === 30) {
						newPoints = 40;
					} else if (prev.points === 40) {
						newPoints = "Game";
					} else {
						newPoints = prev.points;
					}

					return {
						...prev,
						points: newPoints
					};
				})

				setPlayerTurn(originalTurn);
			}

		}

		if (turn === "Player Two") {


			if (succesfulShot) {
				console.log(`${turn} made their shot`);
				setPlayerTurn("Player One");

			} else if (!succesfulShot) {
				console.log(`${turn} missed their shot`);

				setPlayerOneScore(prev => {
					let newPoints;
					if (prev.points === 0) {
						newPoints = 15;
					} else if (prev.points === 15) {
						newPoints = 30;
					} else if (prev.points === 30) {
						newPoints = 40;
					} else if (prev.points === 40) {
						newPoints = "Game";
					} else {
						newPoints = prev.points;
					}

					return {
						...prev,
						points: newPoints
					};
				})

				setPlayerTurn(originalTurn);
			}
		}
	}

	useEffect(() => {

		if (playerOneScore.sets >= 1) {
			setMatchResult({ winner: playerOne.name, picture: playerOne.header.picture })
			setGameStatus(false);
		}

		else if (playerTwoScore.sets >= 1) {
			setMatchResult({ winner: playerTwo.name, picture: playerTwo.header.picture })
			setGameStatus(false);
		}


		else if (playerOneScore.games >= 6) {
			setPlayerOneScore(prev => ({
				...prev,
				games: 0,
				sets: prev.sets + 1
			}))


			setPlayerTwoScore(prev => ({
				...prev,
				points: 0,
				games: 0
			}))
		}

		else if (playerTwoScore.games >= 6) {
			setPlayerTwoScore(prev => ({
				...prev,
				games: 0,
				sets: prev.sets + 1
			}))

			setPlayerOneScore(prev => ({
				...prev,
				points: 0,
				games: 0
			}))
		}

		else if (playerOneScore.points === "Game") {
			setPlayerOneScore(prev => ({
				...prev,
				points: 0,
				games: prev.games + 1
			}))

			setPlayerTwoScore(prev => ({
				...prev,
				points: 0,
			}))

			if (originalTurn === "Player One") {
				setPlayerTurn("Player Two");
				setOriginalTurn("Player Two");
			} else if (originalTurn === "Player Two") {
				setPlayerTurn("Player One");
				setOriginalTurn("Player One");
			}

		}

		else if (playerTwoScore.points === "Game") {

			setPlayerTwoScore(prev => ({
				...prev,
				points: 0,
				games: prev.games + 1
			}))

			setPlayerOneScore(prev => ({
				...prev,
				points: 0,
			}))

			if (originalTurn === "Player Two") {
				setPlayerTurn("Player One");
				setOriginalTurn("Player One");
			} else if (playerTurn === "Player One") {
				setPlayerTurn("Player Two");
				setOriginalTurn("Player Two");
			}
		}

	}, [playerOneScore, playerTwoScore])

	useEffect(() => {

		const keyListener = (e) => {

			if (!gameStatus) return;

			if (playerTurn === "Player One" && Object.values(playerOneKey).includes(e.key)) {
				switch (e.key) {
					case playerOneKey.power: {
						determinePoints(playerOne.stats.power, playerTurn);
						break;
					}
					case playerOneKey.serve: {
						determinePoints(playerOne.stats.serve, playerTurn);
						break;
					}
					case playerOneKey.forehand: {
						determinePoints(playerOne.stats.forehand, playerTurn);
						break;
					}
					case playerOneKey.backhand: {
						determinePoints(playerOne.stats.backhand, playerTurn);
						break;
					}
					case playerOneKey.slice: {
						determinePoints(playerOne.stats.slice, playerTurn);
						break;
					}
					case playerOneKey.volley: {
						determinePoints(playerOne.stats.volley, playerTurn);
						break;
					}
				}

			}
			else if (playerTurn === "Player Two" && Object.values(playerTwoKey).includes(e.key)) {
				console.log(e.key);
				switch (e.key) {
					case playerTwoKey.power: {
						determinePoints(playerTwo.stats.power, playerTurn);
						break;
					}
					case playerTwoKey.serve: {
						determinePoints(playerTwo.stats.serve, playerTurn);
						break;
					}
					case playerTwoKey.forehand: {
						determinePoints(playerTwo.stats.forehand, playerTurn);
						break;
					}
					case playerTwoKey.backhand: {
						determinePoints(playerTwo.stats.backhand, playerTurn);
						break;
					}
					case playerTwoKey.slice: {
						determinePoints(playerTwo.stats.slice, playerTurn);
						break;
					}
					case playerTwoKey.volley: {
						determinePoints(playerTwo.stats.volley, playerTurn);
						break;
					}
					case playerTwoKey.cheat: {
						determinePoints(playerTwo.stats.cheat, playerTurn);
						break;
					}
				}


			}
		}

		window.addEventListener("keydown", keyListener);
		return () => window.removeEventListener("keydown", keyListener);
	}, [playerTurn, gameStatus])

	const saveResult = () => {

		let matchId;

		do {
			matchId = crypto.randomUUID();
		} while (matches.some(match => match.match_id === matchId));


		const newMatch = {
			match_id: matchId,
			players: {
				playerOne: {
					name: playerOne.name,
					picture: playerOne.header.picture,
					color: playerOne.header.color,
					border: playerOne.header.border,
					score: {
						points: playerOneScore.points,
						games: playerOneScore.games,
						sets: playerOneScore.sets
					}
				},
				playerTwo: {
					name: playerTwo.name,
					picture: playerTwo.header.picture,
					color: playerTwo.header.color,
					border: playerTwo.header.border,
					score: {
						points: playerTwoScore.points,
						games: playerTwoScore.games, sets:
							playerTwoScore.sets
					}
				}
			},
			stadium: null,
			tournament: null,
			winner: matchResult.winner,
			status: 'finished'
		}

		setMatches([...matches, newMatch]);
		window.location.reload();

	}

	const viewStats = () => {
		console.log("view stats");
	}

	return (
		<div className='interface-container pointer-events-none'> {gameStatus ? (


			<div className='bg-zinc-300 fixed border-[15px] border-zinc-300 rounded-3xl shadow-2xl w-5/6 h-5/6'>
				<GameInterface
					pictureOne={playerOne.header.picture}
					pictureTwo={playerTwo.header.picture}
					colorOne={playerOne.header.color}
					colorTwo={playerTwo.header.color}
					playerOneScore={playerOneScore}
					playerTwoScore={playerTwoScore}
				/>
			</div>

		) : (
			<div className='flex flex-col items-center justify-center bg-zinc-300 w-[50%] h-[50%] rounded-2xl shadow-2xl'>
				<div className='flex flex-col justify-center items-center'>
					<h2 className='text-4xl'>{`${matchResult.winner} has won`}</h2>
					<div className='flex justify-center items-center bg-white rounded-full w-52 h-52 overflow-hidden mt-2'>
						<img style={{ backgroundImage: `linear-gradient(to bottom, ${playerOne.header.color}, ${playerOne.header.border})` }} className='w-full h-full object-cover' src={matchResult.picture} alt="Photo of winner" />
					</div>
				</div>
				<div className='flex flex-row gap-10 mt-8'>
					<div className='flex flex-col'>
						<h2>Save Game</h2>
						<div className='pointer-events-auto settings-option' onClick={saveResult}>
							<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M219.31,72,184,36.69A15.86,15.86,0,0,0,172.69,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V83.31A15.86,15.86,0,0,0,219.31,72ZM168,208H88V152h80Zm40,0H184V152a16,16,0,0,0-16-16H88a16,16,0,0,0-16,16v56H48V48H172.69L208,83.31ZM160,72a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h56A8,8,0,0,1,160,72Z"></path></svg>
						</div>
					</div>
					<div className='flex flex-col'>
						<h2>View Stats</h2>
						<div className='pointer-events-auto settings-option' onClick={viewStats}>
							<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0V156.69l50.34-50.35a8,8,0,0,1,11.32,0L128,132.69,180.69,80H160a8,8,0,0,1,0-16h40a8,8,0,0,1,8,8v40a8,8,0,0,1-16,0V91.31l-58.34,58.35a8,8,0,0,1-11.32,0L96,123.31l-56,56V200H224A8,8,0,0,1,232,208Z"></path></svg>
						</div>
					</div>
				</div>
			</div>
		)}</div>

	);
}

function GameInterface({ pictureOne, pictureTwo, colorOne, colorTwo, playerOneScore, playerTwoScore }) {

	const { keybinds } = useContext(KeybindsContext);

	return (
		<>

			<div className='relative w-full h-full rounded-3xl'>
				<div>
					<div style={{ backgroundColor: colorOne }} className='absolute top-0 left-0 size-[15%] rounded-tl-xl shadow-2xl'>
						<img src={pictureOne} className='object-contain w-full h-full' />
						<div className='bg-white p-2 text-3xl italic rounded-br-3xl'>{`${playerOneScore.points} - ${playerOneScore.games} - ${playerOneScore.sets}`}</div>
					</div>


					<div className='absolute bottom-0 left-0 rounded-2xl'>
						<ButtonInterface color={colorOne} playerBinds={keybinds.playerOne} />
					</div>
				</div>
				<div className=''>
					<div style={{ backgroundColor: colorTwo }} className='absolute top-0 right-0 size-[15%] rounded-tr-xl shadow-2xl'>
						<img src={pictureTwo} className='object-contain w-full h-full' />
						<div className='bg-white p-2 text-3xl italic rounded-bl-3xl'>{`${playerTwoScore.points} - ${playerTwoScore.games} - ${playerTwoScore.sets}`}</div>
					</div>

					<div className='absolute bottom-0 right-0 rounded-2xl'>
						<ButtonInterface color={colorTwo} playerBinds={keybinds.playerTwo} />
					</div>
				</div>
			</div>
		</>
	)
}

function ButtonInterface({ color, playerBinds }) {

	return (
		<div className='flex flex-col p-6 rounded-2xl shadow-2xl gap-y-4' style={{ backgroundColor: color }}>
			<div>
				<button><a>{playerBinds.power}.</a>Power</button>
				<button><a>{playerBinds.serve}.</a>Serve</button>
				<button><a>{playerBinds.forehand}.</a>Forehand</button>
			</div>

			<div>
				<button><a>{playerBinds.backhand}.</a>Backhand</button>
				<button><a>{playerBinds.slice}.</a>Slice</button>
				<button><a>{playerBinds.volley}.</a>Volley</button>
			</div>
		</div>

	)
}

export default Start;
