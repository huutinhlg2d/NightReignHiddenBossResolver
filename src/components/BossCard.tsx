import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronRight } from 'react-icons/fa';
import { BossIcon } from './BossIcon';
import { Boss } from '../types';

const CardContainer = styled(motion.div)<{ $isExpanded: boolean; $isOnlyOption: boolean }>`
    background-color: #0f172a;
    border: 1px solid ${(props) => (props.$isOnlyOption ? '#22c55e' : props.$isExpanded ? '#60a5fa' : '#1e293b')};
    border-radius: 0.75rem;
    overflow: hidden;
    box-shadow: ${(props) => (props.$isOnlyOption ? '0 10px 15px -3px rgba(34, 197, 94, 0.3)' : 'none')};

    &:hover {
        border-color: #60a5fa;
        box-shadow: 0 10px 15px -3px rgba(96, 165, 250, 0.2);
    }
`;

const Badge = styled.span`
    padding: 0.25rem 0.625rem;
    background-color: #1e293b;
    border: 1px solid #475569;
    border-radius: 0.5rem;
    font-size: 0.875rem;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 0.25rem;
    color: #cbd5e1;
`;

interface Props {
    boss: Boss;
    index: number;
    isExpanded: boolean;
    onToggle: () => void;
    onSelectNight1: (name: string | null) => void;
    onSelectNight2: (name: string | null) => void;
    selectedNight1: string | null;
    selectedNight2: string | null;
    isOnlyOption: boolean;
}

export function BossCard({ boss, index, isExpanded, onToggle, onSelectNight1, onSelectNight2, selectedNight1, selectedNight2, isOnlyOption }: Props) {
    const totalCombinations = boss.night1.length * boss.night2.length;

    return (
        <CardContainer
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            $isExpanded={isExpanded}
            $isOnlyOption={isOnlyOption}
        >
            <div
                onClick={onToggle}
                style={{ padding: '1rem', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flex: 1 }}>
                    <BossIcon boss={boss} size="large" />
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#f1f5f9', margin: 0 }}>{boss.name}</h3>
                            {isOnlyOption && (
                                <motion.span
                                    animate={{ opacity: [0.5, 1, 0.5] }}
                                    transition={{ repeat: Infinity, duration: 2 }}
                                    style={{
                                        padding: '0.25rem 0.5rem',
                                        fontSize: '0.75rem',
                                        background: 'linear-gradient(to right, #16a34a, #22c55e)',
                                        color: 'white',
                                        borderRadius: '9999px',
                                    }}
                                >
                                    ✓ Guaranteed
                                </motion.span>
                            )}
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            <Badge>🌙 {boss.night1.length} N1</Badge>
                            <Badge>🌕 {boss.night2.length} N2</Badge>
                            <Badge style={{ background: 'linear-gradient(to right, #1e293b, #0f172a)' }}>🎲 {totalCombinations} paths</Badge>
                        </div>
                    </div>
                </div>
                <motion.div
                    animate={{ rotate: isExpanded ? 90 : 0 }}
                    style={{ color: '#60a5fa', fontSize: '1.25rem', display: 'flex', alignItems: 'center' }}
                >
                    <FaChevronRight />
                </motion.div>
            </div>

            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        style={{ borderTop: '1px solid #1e293b', overflow: 'hidden' }}
                    >
                        <div style={{ padding: '1rem' }}>
                            {/* Night Selection Logic (Render buttons similar to original) */}
                            <NightSection
                                title="Night 1 Bosses"
                                icon="🌙"
                                options={boss.night1}
                                selected={selectedNight1}
                                onSelect={onSelectNight1}
                            />
                            <NightSection
                                title="Night 2 Bosses"
                                icon="🌃"
                                options={boss.night2}
                                selected={selectedNight2}
                                onSelect={onSelectNight2}
                            />

                            {selectedNight1 && selectedNight2 ? (
                                <div style={{ display: 'flex', justifyContent: 'center', paddingTop: '1rem', borderTop: '1px solid #1e293b' }}>
                                    <ClearButton
                                        onClick={() => {
                                            onSelectNight1(null);
                                            onSelectNight2(null);
                                        }}
                                    >
                                        Clear Selection
                                    </ClearButton>
                                </div>
                            ) : (
                                <HintBox>💡 Click any Night 1 and Night 2 boss above to test specific paths to {boss.name}</HintBox>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </CardContainer>
    );
}

// Styled components nhỏ cho BossCard
const NightSection = ({ title, icon, options, selected, onSelect }: any) => (
    <div style={{ marginBottom: '1rem' }}>
        <div
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginBottom: '0.75rem',
                paddingBottom: '0.5rem',
                borderBottom: '1px solid #1e293b',
            }}
        >
            <span>{icon}</span>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase' }}>
                {title} ({options.length})
            </span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {options.map((opt: string) => (
                <OptionButton key={opt} $active={selected === opt} onClick={() => onSelect(opt)}>
                    {opt}
                </OptionButton>
            ))}
        </div>
    </div>
);

const OptionButton = styled.button<{ $active: boolean }>`
    padding: 0.5rem 0.75rem;
    border-radius: 0.5rem;
    font-size: 0.875rem;
    border: 1px solid ${(props) => (props.$active ? '#60a5fa' : '#475569')};
    background: ${(props) => (props.$active ? 'linear-gradient(to right, #2563eb, #3b82f6)' : '#1e293b')};
    color: ${(props) => (props.$active ? 'white' : '#e2e8f0')};
    cursor: pointer;
    transition: all 0.2s;
    &:hover {
        transform: translateY(-2px);
        border-color: #60a5fa;
    }
`;

const ClearButton = styled.button`
    padding: 0.625rem 1.25rem;
    background: #1e293b;
    border: 1px solid #7f1d1d;
    color: #f87171;
    border-radius: 0.5rem;
    font-weight: 600;
    cursor: pointer;
    &:hover {
        background: #7f1d1d;
        color: white;
    }
`;

const HintBox = styled.div`
    margin-top: 1rem;
    padding: 0.75rem;
    background: rgba(96, 165, 250, 0.1);
    border: 1px solid rgba(96, 165, 250, 0.3);
    border-radius: 0.5rem;
    text-align: center;
    font-size: 0.875rem;
    color: #94a3b8;
`;
