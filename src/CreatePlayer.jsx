import { useState, useContext, useEffect } from 'react';
import { PlayersContext } from './context/Players';
import UploadImage from './UploadImage';
import { ArchetypesContext } from './context/Archetypes';

function CreatePlayer() {

    return (
        <div className='fixed h-screen w-screen flex'>
            <PlayerCreationForm />
        </div>
    )
}

function PlayerCreationForm() {

    const [filledForm, setFilledForm] = useState(false);
    const [name, setName] = useState('');
    const [image, setImage] = useState('src/assets/images/default-picture.jpg')
    const [archetype, setArchetype] = useState({});
    const [color, setColor] = useState('');
    const [border, setBorder] = useState('');
    const [power, setPower] = useState(0);
    const [serve, setServe] = useState(0);
    const [forehand, setForehand] = useState(0);
    const [backhand, setBackhand] = useState(0);
    const [slice, setSlice] = useState(0);
    const [volley, setVolley] = useState(0);

    const { players, setPlayers } = useContext(PlayersContext);
    const { archetypes } = useContext(ArchetypesContext);

    const createPlayer = () => {
        const newPlayer = {
        name : name,
        header : { picture : image, color: color, border: border},
        archetype : archetype.type,
        stats: { power : power, serve : serve, forehand : forehand, backhand: backhand, slice : slice, volley : volley },
        score: { points : 0, games: 0, sets: 0},
        status: "available"
        };

        setPlayers([...players, newPlayer]);
    };

    useEffect(() => {
        if( name !== '' &&
            Object.keys(archetype).length !== 0 &&
            power !== 0 &&
            serve !== 0 &&            
            forehand !== 0 &&
            backhand !== 0 &&
            volley !== 0 &&
            slice !== 0
        ) {
            setFilledForm(true); return;
        } else {
            setFilledForm(false);
        }

        
    }, [name, archetype, power, serve, forehand, backhand, slice, volley]);

    useEffect(() => {
        if(archetype) { setColor(archetype.color); setBorder(archetype.border); }
    
    }, [archetype])

    useEffect(() => {
        // setName('');    setArchetype('');   setColor('');   setBorder('');  setPower(0);
        // setServe(0);    setForehand(0);     setBackhand(0); setSlice(0);    setVolley(0);
    }, [players])

    return (
        <form className='creation-container'>
            <div className='flex flex-col'>
                <p className='mb-4'>Name</p>
                <div className='flex justify-center'>
                     <div className='flex flex-row justify-between gap-8 w-[60%] mb-4'>
                        <div className='flex-grow'>
                            <input 
                                className='m-auto w-full h-[60px] rounded-full mb-4' 
                                value={name}
                                onChange={ (e) => setName(e.target.value)}
                                maxLength="20" 
                                type='text'>
                            </input>
                        </div>
                        <div>
                            <UploadImage setImageUrl={(url) => setImage(url)} />
                        </div>
                    </div>
                </div>

            </div>
            <div className='flex flex-col justify-center'>
                <p className='mb-4'>Archetype</p>
                <div className='flex flex-row justify-center w-[60%] m-auto rounded-full gap-20 mb-4'>
                    <Archetype 
                        type={"The Mastermind"} 
                        description={"Master tacticians who control the court with precision and variety. Seamlessly blending offense and defense, they adapt instantly, outthinking opponents with flawless timing and shot selection."} 
                        color={archetypes.mastermind.color}
                        border={archetypes.mastermind.border}
                        selected={(value) => setArchetype(value)}/>
                    <Archetype
                        type={"The Grinder"} 
                        description={"Relentless and resilient, they wear down opponents with tireless defense and endless baseline rallies. Their strength lies in stamina and mental toughness-every point is a battle of attrition."}
                        color={archetypes.grinder.color} 
                        border={archetypes.grinder.border} 
                        selected={(value) => setArchetype(value)}/>
                    <Archetype 
                        type={"The Blitz"} 
                        description={"Explosive and aggressive, they strike fast with sharp serves and rush the net to finish points quickly. Their game thrives on surprise and pressure, turning matches into fast-paced showdowns."}
                        color={archetypes.blitz.color}   
                        border={archetypes.blitz.border} 
                        selected={(value) => setArchetype(value)}/>
                    <Archetype 
                        type={"The Striker"} 
                        description={"Powerhouses who dominate with thunderous serves and heavy groundstrokes. They seize momentum with sheer force, ending points in a flash and overwhelming foes with raw, explosive energy."}
                        color={archetypes.striker.color} 
                        border={archetypes.striker.border} 
                        selected={(value) => setArchetype(value)}/>
                </div>
            </div>

            <HitType type={"Power"}    hitValues={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]} selected={(value) => setPower(value)}/>
            <HitType type={"Serve"}    hitValues={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]} selected={(value) => setServe(value)}/>
            <HitType type={"Forehand"} hitValues={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]} selected={(value) => setForehand(value)}/>
            <HitType type ={"Backhand"} hitValues={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]} selected={(value) => setBackhand(value)}/>
            <HitType type={"Slice"}    hitValues={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]} selected={(value) => setSlice(value)}/>
            <HitType type={"Volley"}   hitValues={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]} selected={(value) => setVolley(value)}/>

            <div> { filledForm &&
                <div onClick={() => createPlayer()} className='create-player bg-white absolute bottom-0 right-0' type="submit">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"></path></svg>
                </div>
            }
            </div>
        </form>

    );
}

function Archetype({ type, description, color, border, selected}) {

    const [isHovered, setIsHovered] = useState(false);

    const onOver = () => {
        setIsHovered(true);
    }

    const onLeave = () => {
        setIsHovered(false);
    }

    const chosenArchetype = (type) => {

        let archetypeTheme = {type, color, border};

        if(selected) {
            selected(archetypeTheme);
        
        } else {
            // console.log(`${type} was unable to be selected`);
        }
    }

    return (
        <div className='relative' onMouseEnter={onOver} onMouseLeave={onLeave}>

            <div onClick={() => chosenArchetype(type)} className='archetype'>
                    <div style={{backgroundColor: color, border: `3px solid ${border}`}} className='w-[60px] h-[60px] rounded-full'>
                    </div>
            </div>
            
            
                <div className={`fixed left-1/2 top-1/2 z-10 transform -translate-x-1/2 -translate-y-1/2 transition-opacity 
                ${isHovered ? 'duration-1000 opacity-100' : 'opacity-0 pointer-events-none'}`}>
                    <div style={{ backgroundColor: color, border: `3px solid ${border}`, width: "520px" }} className='m-8 rounded-3xl shadow-xl'>
                        <h2 style={{ color: border}} className={`my-8 text-4xl`}>{type}</h2>
                        <p className='text-black m-8 text-2xl font-extralight not-italic'>{description}</p>
                    </div>
                </div> 
          
        
        </div>
    )
}

function HitType({ type, hitValues, selected}) {

    const chosenValue = (idx) => {
        if(selected) {
            selected(hitValues[idx]);
        } else {
            // console.log(`${type}: ${hitValues[idx]} was unable to be selected`);
        }
    }

    return (
        <div>
            <p className='m-4'>{type}</p>
            <div className='mb-4'>
                <div className='bg-white flex flex-row justify-evenly items-center p-2 m-auto w-[60%] h-[60px] rounded-full shadow-xl'>
                    {hitValues.map((value, idx) => (
                        <div key={idx} className='hit-value' onClick={() => chosenValue(idx)}><div className='flex justify-center items-center w-11 h-14 rounded-full'>{value}</div></div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default CreatePlayer;