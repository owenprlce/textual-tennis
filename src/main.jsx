import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import TennisGame from './TennisGame.jsx'
import { PlayersProvider } from './context/Players.jsx'
import { MatchesProvider } from './context/Matches.jsx'
import { KeybindsProvider } from './context/Keybinds.jsx'
import { ArchetypesProvider } from './context/Archetypes.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ArchetypesProvider>
      <PlayersProvider>
        <MatchesProvider>
          <KeybindsProvider>
            <TennisGame />
          </KeybindsProvider>
        </MatchesProvider>
      </PlayersProvider>
    </ArchetypesProvider>
  </StrictMode>,
)
