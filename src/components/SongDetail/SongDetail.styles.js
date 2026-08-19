import styled from "styled-components";

export const SongDetailContainer = styled.main`
    padding: ${({ theme }) => theme.spacing.large};
    max-width: 1000px;
    margin: 0 auto;
`;

export const SongDetailCard = styled.section`
    display: flex;
    gap: ${({ theme }) => theme.spacing.large};
    padding: ${({ theme }) => theme.spacing.large};
    background-color: ${({ theme }) => theme.colors.surface};
    border-radius: ${({ theme }) => theme.borderRadius.large};
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

export const SongDetailImage = styled.img`
    width: 300px;
    height: 300px;
    object-fit: cover;
    border-radius: ${({ theme }) => theme.borderRadius.medium};
`;

export const SongDetailInfo = styled.div`
    flex: 1;

    h1 {
        margin-top: 0;
        margin-bottom: 1.5rem;
    }

    p {
        margin: 0.7rem 0;
        line-height: 1.5;
    }
`;

export const SongDetailDescription = styled.p`
    margin-top: 1.5rem !important;
`;

export const SongDetailMessage = styled.div`
    padding: ${({ theme }) => theme.spacing.large};
    text-align: center;

    button {
        padding: 0.6rem 1rem;
        cursor: pointer;
    }
`;