import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import styled from 'styled-components';

// Imports dữ liệu và logic
import { FINAL_BOSSES } from './data/finalBosses';
import { buildBossLookup, getBossCountForOption, getNight1Options, getNight2Options, getValidOptions, resolveFinalBosses } from './lib/solver';

// Components
import { CustomSelect, SelectWrapper } from '@components';
import { ResultsPanel } from '@components/ResultsPanel';
import { StatsPanel } from '@components/StatsPanel';

// Types & Styles
import { GlobalStyle, palette } from '@styles';
import { NightType } from '@types';
import { FaArrowsRotate } from 'react-icons/fa6';

// --- Styled Components ---

const AppContainer = styled.div`
    min-height: 100vh;
    padding: 1.5rem; /* p-6 */
`;

const MainContent = styled.main`
    max-width: 80rem; /* max-w-7xl (1280px) */
    margin: 0 auto;
`;

const Header = styled.header`
    text-align: center;
    margin-bottom: 2rem; /* mb-8 */
    padding-bottom: 1.5rem; /* pb-6 */
    border-bottom: 2px solid #1e293b; /* border-slate-800 */
`;

const Title = styled.h1`
    font-size: 3rem; /* text-5xl */
    font-weight: 800;
    margin-bottom: 0.5rem;

    /* Gradient Text Effect */
    background: linear-gradient(to right, #60a5fa, #c084fc);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
`;

const Subtitle = styled.p`
    color: #94a3b8; /* text-slate-400 */
    font-size: 1rem;
`;

const ControlsGrid = styled.div`
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.25rem; /* gap-5 */
    margin-bottom: 2rem;

    @media (min-width: 768px) {
        grid-template-columns: repeat(2, minmax(0, 1fr)); /* md:grid-cols-2 */
    }
`;

const ResetButton = styled(motion.button)`
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 2.625rem;
    gap: 0.5rem;
    width: 100%;
    padding: 0.75rem 1.5rem;
    background-color: #1e293b;
    border: 1px solid #475569;
    color: ${palette.white};
    border-radius: 0.5rem;
    font-weight: 600;
    font-size: 1rem;
    cursor: pointer;
    margin-bottom: 2rem;
    transition: all 0.2s;

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        filter: grayscale(0.5);
        color: ${palette.gray5};
    }

    &:hover:not(:disabled) {
        background-color: #334155;
        border-color: #64748b;
    }
`;

const AppFooter = styled.footer`
    margin-top: 2rem;
    padding: 1rem;
    text-align: center;
    color: #64748b;
    font-size: 0.875rem;
    background-color: #020617;
    border-radius: 0.5rem;
    border: 1px solid #1e293b;
`;

// --- Main App Component ---

function App() {
    const [night1, setNight1] = useState<string | null>(null);
    const [night2, setNight2] = useState<string | null>(null);
    const [expandedBoss, setExpandedBoss] = useState<string | null>(null);

    // Logic memoized (Giữ nguyên)
    const night1Options = useMemo(() => getNight1Options(), []);
    const night2Options = useMemo(() => getNight2Options(), []);
    const bossLookup = useMemo(() => buildBossLookup(), []);
    const possibleBosses = useMemo(() => resolveFinalBosses(night1, night2), [night1, night2]);

    const validNight1Options = useMemo(() => getValidOptions('night1', possibleBosses, night1Options), [possibleBosses, night1Options]);

    const validNight2Options = useMemo(() => getValidOptions('night2', possibleBosses, night2Options), [possibleBosses, night2Options]);

    const handleReset = () => {
        setNight1(null);
        setNight2(null);
    };

    const handleToggleExpand = (bossId: string | null) => {
        setExpandedBoss(expandedBoss === bossId ? null : bossId);
    };

    const getBossCount = (nightType: NightType, option: string) => {
        return getBossCountForOption(nightType, option, possibleBosses);
    };

    const renderResetButton = () => {
        const disabled = !night1 && !night2;
        return (
            <ResetButton
                disabled={disabled}
                onClick={handleReset}
                whileHover={disabled ? undefined : { scale: 1.01 }}
                whileTap={disabled ? undefined : { scale: 0.99 }}
            >
                <motion.div
                    animate={{ rotate: disabled ? 180 : 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    style={{ fontSize: '1rem', display: 'flex', alignItems: 'center' }}
                >
                    <FaArrowsRotate />
                </motion.div>
                Reset All Selections
            </ResetButton>
        );
    };

    return (
        <AppContainer>
            <GlobalStyle />
            <MainContent>
                <Header>
                    <Title>🗡️ Nightreign Boss Resolver</Title>
                    <Subtitle>Find which Night 3 boss you'll face based on Night 1 & 2 encounters</Subtitle>
                </Header>

                <StatsPanel
                    night1Selected={night1 !== null}
                    night2Selected={night2 !== null}
                    resultCount={possibleBosses.length}
                    totalCount={FINAL_BOSSES.length}
                />

                <ControlsGrid>
                    <CustomSelect
                        label="Night 1 Boss"
                        value={night1}
                        onChange={setNight1}
                        onClear={() => setNight1(null)}
                        options={night1Options}
                        validOptions={validNight1Options}
                        bossLookup={bossLookup}
                        nightType="night1"
                        getBossCount={getBossCount}
                    />
                    <CustomSelect
                        label="Night 2 Boss"
                        value={night2}
                        onChange={setNight2}
                        onClear={() => setNight2(null)}
                        options={night2Options}
                        validOptions={validNight2Options}
                        bossLookup={bossLookup}
                        nightType="night2"
                        getBossCount={getBossCount}
                    />
                </ControlsGrid>

                {renderResetButton()}

                <ResultsPanel
                    results={possibleBosses}
                    expandedBoss={expandedBoss}
                    onToggleExpand={handleToggleExpand}
                    onSelectNight1={setNight1}
                    onSelectNight2={setNight2}
                    selectedNight1={night1}
                    selectedNight2={night2}
                    totalCount={FINAL_BOSSES.length}
                />

                <AppFooter>
                    <p>💡 Tip: Select bosses from Night 1 and/or Night 2 to narrow down possible Night 3 final bosses</p>
                </AppFooter>
            </MainContent>
        </AppContainer>
    );
}

export default App;
