import MainMenu, { BackToMenuButton } from './MenuScreen.jsx'
import CreatePlayer from './CreatePlayer.jsx'
import MatchHistory from './MatchHistory.jsx'
import Start from './Start.jsx'
import Settings from './Settings.jsx'

import { useState } from 'react';

export default function TennisGame() {
    const [currentView, setCurrentView] = useState('mainMenu');

    const renderView = () => {
        switch (currentView) {
            case 'createPlayer':
                return (
                    <>
                        <CreatePlayer />
                        <BackToMenuButton toMenu={ () => setCurrentView('mainMenu')} />
                    </>
                )   
            case 'matchHistory':
                return (
                    <>
                        <MatchHistory />
                        <BackToMenuButton toMenu={ () => setCurrentView('mainMenu')} />
                    </>
                )   
            case 'start':
                return (
                    <>
                        <Start />
                        <BackToMenuButton toMenu={ () => setCurrentView('mainMenu')} />
                    </>
                )   
            case 'settings':
                return (
                    <>
                        <Settings />
                        <BackToMenuButton toMenu={ () => setCurrentView('mainMenu')} />
                    </>
                )   
            default:
                return ( <MainMenu setCurrentView={setCurrentView}/> ) 
        }
    };

    return (
      <>
        {renderView()} 
      </>
    );

}