import { palette } from '@styles';
import { BossLookup, NightType } from '@types';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import styled from 'styled-components';

export const SelectWrapper = styled.div`
    background-color: #020617;
    border-radius: 0.75rem;
    padding: 1.25rem;
    border: 1px solid #1e293b;
    transition: border-color 0.2s;
    &:hover {
        border-color: #475569;
    }
`;

const DropdownContent = styled(motion.div)`
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    margin-top: 0.25rem;
    background-color: #0f172a;
    border: 1px solid #475569;
    border-radius: 0.5rem;
    max-height: 24rem;
    overflow-y: auto;
    z-index: 50;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3);
`;

const DropdonwOption = styled.div`
    padding: 0.75rem;
    cursor: pointer;
    border-bottom: 1px solid #1e293b;

    &:hover {
        background-color: #1e293b;
    }
`;

const ClearButton = styled.button`
    background: none;
    border: 1px solid #7f1d1d;
    color: #f87171;
    padding: 0.25rem 0.75rem;
    border-radius: 0.375rem;
    cursor: pointer;

    &:hover {
        color: ${palette.white};
        background: #7f1d1d;
    }
`;

interface Props {
    label: string;
    value: string | null;
    onChange: (val: string) => void;
    onClear: () => void;
    options: string[];
    validOptions: string[];
    bossLookup: BossLookup;
    nightType: NightType;
    getBossCount: (type: NightType, option: string) => number;
}

export function CustomSelect({ label, value, onChange, onClear, validOptions, bossLookup, nightType, getBossCount }: Props) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const affectedBosses = value ? bossLookup[nightType][value] || [] : [];

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            return () => document.removeEventListener('mousedown', handleClickOutside);
        }
    }, [isOpen]);

    return (
        <SelectWrapper>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <label style={{ fontWeight: 600, fontSize: '1.125rem', color: '#f1f5f9' }}>{label}</label>
                {value && (
                    <ClearButton
                        onClick={(e) => {
                            e.stopPropagation();
                            onClear();
                        }}
                    >
                        Clear
                    </ClearButton>
                )}
            </div>

            <div ref={dropdownRef} style={{ position: 'relative' }}>
                <div
                    onClick={() => setIsOpen(!isOpen)}
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.75rem',
                        background: '#0f172a',
                        border: '1px solid #475569',
                        borderRadius: '0.5rem',
                        cursor: 'pointer',
                        gap: '0.5rem',
                    }}
                >
                    {value ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, minWidth: 0 }}>
                            <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{value}</span>
                            <div style={{ display: 'flex', gap: '0.25rem' }}>
                                {affectedBosses.map((boss) => (
                                    <span key={boss.id} title={boss.name}>
                                        {boss.icon}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <span style={{ color: '#64748b' }}>-- Select {nightType === 'night1' ? 'Night 1' : 'Night 2'} Boss --</span>
                    )}
                    <FaChevronDown style={{ fontSize: '0.75rem', transition: 'transform 0.2s', transform: isOpen ? 'rotate(180deg)' : 'none' }} />
                </div>

                <AnimatePresence>
                    {isOpen && (
                        <DropdownContent initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                            {validOptions.map((option) => {
                                const count = getBossCount(nightType, option);
                                const optionBosses = bossLookup[nightType][option] || [];
                                return (
                                    <DropdonwOption
                                        key={option}
                                        onClick={() => {
                                            onChange(option);
                                            setIsOpen(false);
                                        }}
                                    >
                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <span>{option}</span>
                                            <span style={{ color: '#60a5fa', fontWeight: 600, flexShrink: 0 }}>→ {count}</span>
                                        </div>
                                        <div style={{ display: 'flex', gap: '0.25rem', marginTop: '0.25rem' }}>
                                            {optionBosses.map((b) => (
                                                <span key={b.id} style={{ opacity: 0.7, fontSize: '0.875rem' }}>
                                                    {b.icon}
                                                </span>
                                            ))}
                                        </div>
                                    </DropdonwOption>
                                );
                            })}
                        </DropdownContent>
                    )}
                </AnimatePresence>
            </div>
            {/* Possible Night 3 section remains similar with styled components */}
        </SelectWrapper>
    );
}
