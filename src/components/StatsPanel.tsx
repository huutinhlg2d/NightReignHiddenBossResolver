import styled from 'styled-components';
import { motion } from 'framer-motion';

// Styled Components thay thế cho Tailwind classes
const StatsContainer = styled(motion.div)`
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 1.5rem; /* gap-6 */
    margin-bottom: 1.5rem; /* mb-6 */
    padding: 1rem; /* p-4 */
    background-color: #020617; /* bg-slate-950 */
    border-radius: 0.75rem; /* rounded-xl */
    border: 1px solid #1e293b; /* border-slate-800 */

    @media (min-width: 640px) {
        flex-direction: row; /* sm:flex-row */
    }
`;

const StatItem = styled.div`
    display: flex;
    gap: 0.5rem; /* gap-2 */
    align-items: center;
    justify-content: center;
`;

const Label = styled.span`
    color: #94a3b8; /* text-slate-400 */
    font-size: 0.875rem; /* text-sm */
`;

const StatusValue = styled.span`
    color: #e2e8f0; /* text-gray-200 */
    font-weight: 600; /* font-semibold */
`;

const CountValue = styled.span`
    color: #60a5fa; /* text-blue-400 */
    font-weight: 600;
    font-size: 1.125rem; /* text-lg */
`;

const TotalPart = styled.span`
    color: #64748b; /* text-slate-500 */
    font-size: 1rem; /* text-base */
`;

// Định nghĩa Interface cho Props
interface StatsPanelProps {
    night1Selected?: boolean;
    night2Selected?: boolean;
    resultCount: number;
    totalCount: number;
}

export function StatsPanel({ night1Selected, night2Selected, resultCount, totalCount }: StatsPanelProps) {
    const getStatusText = (): string => {
        if (!night1Selected && !night2Selected) return 'No filters';
        if (night1Selected && night2Selected) return 'Both nights selected';
        return 'One night selected';
    };

    return (
        <StatsContainer>
            <StatItem>
                <Label>Status:</Label>
                <StatusValue>{getStatusText()}</StatusValue>
            </StatItem>

            <StatItem>
                <Label>Narrowed down to:</Label>
                <CountValue>
                    {resultCount} <TotalPart>/ {totalCount}</TotalPart>
                </CountValue>
            </StatItem>
        </StatsContainer>
    );
}
