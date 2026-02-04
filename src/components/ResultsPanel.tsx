import styled from 'styled-components';
import { BossCard } from './BossCard';
import { Boss } from '@types';

const Panel = styled.div`
    background-color: #020617;
    border-radius: 0.75rem;
    padding: 1.5rem;
    border: 1px solid #1e293b;
`;

interface Props {
    results: Boss[];
    expandedBoss: string | null;
    onToggleExpand: (id: string) => void;
    onSelectNight1: (name: string | null) => void;
    onSelectNight2: (name: string | null) => void;
    selectedNight1: string | null;
    selectedNight2: string | null;
    totalCount: number;
}

export function ResultsPanel({
    results,
    expandedBoss,
    onToggleExpand,
    onSelectNight1,
    onSelectNight2,
    selectedNight1,
    selectedNight2,
    totalCount,
}: Props) {
    return (
        <Panel>
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1.25rem',
                    paddingBottom: '1rem',
                    borderBottom: '1px solid #1e293b',
                }}
            >
                <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: '#f1f5f9', margin: 0 }}>Possible Night 3 Bosses</h2>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem' }}>
                    <span style={{ fontSize: '2.25rem', fontWeight: 700, color: '#60a5fa' }}>{results.length}</span>
                    <span style={{ fontSize: '1.25rem', color: '#64748b' }}>/ {totalCount}</span>
                </div>
            </div>

            {results.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '2.5rem 0', color: '#94a3b8' }}>
                    <p style={{ fontSize: '1.5rem' }}>❌ No matching bosses found</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
                    {results.map((boss, index) => (
                        <BossCard
                            key={boss.id}
                            boss={boss}
                            index={index}
                            isExpanded={expandedBoss === boss.id}
                            onToggle={() => onToggleExpand(boss.id)}
                            onSelectNight1={onSelectNight1}
                            onSelectNight2={onSelectNight2}
                            selectedNight1={selectedNight1}
                            selectedNight2={selectedNight2}
                            isOnlyOption={results.length === 1}
                        />
                    ))}
                </div>
            )}
        </Panel>
    );
}
