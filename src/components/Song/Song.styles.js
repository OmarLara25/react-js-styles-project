import styled from "styled-components";

export const SongContainer = styled.article`
    background-color: ${({ theme }) => theme.colors.surface};
    border-left: 5px solid
        ${({ $hasAction, theme }) =>
            $hasAction
                ? theme.colors.accent
                : theme.colors.border};
    border-radius: ${({ theme }) => theme.borderRadius.medium};
    padding: 20px;
    margin-bottom: 20px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
`;

export const SongTitle = styled.h2`
    margin-top: 0;
    margin-bottom: 10px;
`;

export const SongInfo = styled.p`
    margin: 6px 0;
`;

export const SongButton = styled.button`
    margin-top: 10px;
    padding: 8px 14px;
    border: none;
    border-radius: ${({ theme }) => theme.borderRadius.small};
    background-color: ${({ theme }) => theme.colors.primary};
    color: white;
    cursor: pointer;
`;