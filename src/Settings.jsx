import { useContext, useState } from 'react';
import { KeybindsContext } from './context/Keybinds';
import { PlayersContext } from './context/Players';

export function Settings() {

    const { keybinds } = useContext(KeybindsContext);

    return (
        <div className='fixed flex justify-center items-center h-screen w-screen'>
            <div className='flex flex-col justify-center absolute w-screen h-4/6 bg-zinc-300 shadow-2xl'>
                <RenderPlayerKeybinds keybinds={keybinds} />
                <SettingsOptions resetBinds={"Reset Keybinds"} resetPlayers={"Reset Players"} deletePlayer={"Delete Player"} />
            </div>
        </div>
    )
}

function RenderPlayerKeybinds({ keybinds }) {

    const { changeBind } = useContext(KeybindsContext);

    const [isHovered, setIsHovered] = useState(null);
    const [isClicked, setIsClicked] = useState(false);
    const [inputValue, setInputValue] = useState('');

    let playerTwoWithoutPowerShot = Object.fromEntries(
        Object.entries(keybinds.playerTwo).filter(([action]) => action !== 'cheat')
    );

    return (
        <div className='settings-container'>
            <div>
                <h2>Player One</h2>
                <ul className='keybinds'>
                    {Object.entries(keybinds.playerOne).map(([action, key], index) => (
                        <li
                            className='key'
                            onClick={() => {
                                setIsClicked(true);
                            }}
                            onMouseEnter={() => setIsHovered(`p1-${index}`)}
                            onMouseLeave={() => {
                                setIsHovered(null);
                                setIsClicked(false);
                                setInputValue('');
                            }}

                            key={`p1-${index}`}>

                            {isHovered === `p1-${index}` ?

                                isClicked ? (
                                    <input 
                                        maxLength={1}
                                        autoFocus 
                                        onChange={(e) => { 
                                            changeBind("PlayerOne", action, e.target.value);
                                            setInputValue(e.target.value); }}
                                        className='opacity-100 outline-none text-white bg-zinc-700 shadow-none m-4 p-4 w-60 h-32 rounded-xl transition-none' 
                                        value={inputValue} 
                                        type='text'>
                                        
                                        </input>
                                ) : (
                                    <div>{action}</div>

                                ) : (
                                    <div>{key}</div>
                                )

                            }

                        </li>
                    ))}
                </ul>

            </div>

            <div>
                <h2>Player Two</h2>
                <ul className='keybinds'>
                    {Object.entries(playerTwoWithoutPowerShot).map(([action, key], index) => (
                        <li
                            className='key'
                            onClick={() =>  {
                                setIsClicked(true);
                            }}
                            onMouseEnter={() => setIsHovered(`p2-${index}`)}
                            onMouseLeave={() => {
                                setIsHovered(null);
                                setIsClicked(false);
                                setInputValue('');
                            }}
                            key={`p2-${index}`}>
                            
                                {isHovered === `p2-${index}` ?

                                isClicked ? (
                                    <input 
                                        maxLength={1}
                                        autoFocus 
                                        onChange={(e) => { 
                                            changeBind("PlayerTwo", action, e.target.value);
                                            setInputValue(e.target.value); }}
                                        className='opacity-100 outline-none text-white bg-zinc-700 shadow-none m-4 p-4 w-60 h-32 rounded-xl transition-none' 
                                        value={inputValue} 
                                        type='text'>
                                        </input>
                                ) : (
                                    <div>{action}</div>

                                ) : (
                                    <div>{key}</div>
                                )

                            }
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )

}

function SettingsOptions({ resetBinds, resetPlayers, deletePlayer }) {

    const { resetKeybinds } = useContext(KeybindsContext);
    const { resetAllPlayers } = useContext(PlayersContext);

    return (
        <div className='flex flex-row justify-center mt-40'>
            <div>
                <h2>{resetBinds}</h2>
                <div onClick={() => resetKeybinds()} className='settings-option'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm0,144H32V64H224V192Zm-16-64a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H200A8,8,0,0,1,208,128Zm0-32a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H200A8,8,0,0,1,208,96ZM72,160a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16h8A8,8,0,0,1,72,160Zm96,0a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,160Zm40,0a8,8,0,0,1-8,8h-8a8,8,0,0,1,0-16h8A8,8,0,0,1,208,160Z"></path></svg>
                </div>
            </div>
            <div>
                <h2>{deletePlayer}</h2>
                <div className='settings-option'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M256,136a8,8,0,0,1-8,8H200a8,8,0,0,1,0-16h48A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"></path></svg>
                </div>
            </div>
            <div>
                <h2>{resetPlayers}</h2>
                <div onClick={() => resetAllPlayers()} className='settings-option'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M168,56a8,8,0,0,1,8-8h48a8,8,0,0,1,0,16H176A8,8,0,0,1,168,56Zm58.08,37.33a103.93,103.93,0,1,1-80.76-67.89,8,8,0,0,1-2.64,15.78A88.07,88.07,0,0,0,40,128a87.62,87.62,0,0,0,22.24,58.41A79.66,79.66,0,0,1,98.3,157.66a48,48,0,1,1,59.4,0,79.66,79.66,0,0,1,36.06,28.75A88,88,0,0,0,211,98.67a8,8,0,0,1,15.09-5.34ZM128,152a32,32,0,1,0-32-32A32,32,0,0,0,128,152Zm0,64a87.57,87.57,0,0,0,53.92-18.5,64,64,0,0,0-107.84,0A87.57,87.57,0,0,0,128,216Z"></path></svg>
                </div>
            </div>
        </div>
    )
}

export default Settings;