import { Boss } from '@types';
import styled from 'styled-components';

interface IconProps {
    $size: 'small' | 'large';
}

const IconWrapper = styled.div<IconProps>`
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #0f172a; /* slate-900 */
    border: 1px solid #475569; /* slate-600 */
    border-radius: 0.5rem;
    transition: all 0.2s;
    width: ${(props) => (props.$size === 'large' ? '4rem' : '2.25rem')};
    height: ${(props) => (props.$size === 'large' ? '4rem' : '2.25rem')};
    font-size: ${(props) => (props.$size === 'large' ? '2.25rem' : '1.25rem')};

    &:hover {
        border-color: #60a5fa; /* blue-400 */
        transform: scale(1.1);
    }
`;

interface Props {
    boss: Boss;
    size?: 'small' | 'large';
}

export function BossIcon({ boss, size = 'small' }: Props) {
    return (
        <IconWrapper $size={size} title={boss.name}>
            <span>{boss.icon}</span>
        </IconWrapper>
    );
}
