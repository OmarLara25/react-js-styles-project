import styled from "styled-components";

export const SearchForm = styled.form`
    display: flex;
    gap: ${({ theme }) => theme.spacing.small};
    max-width: 850px;
    margin: 0 auto 30px;
`;

export const SearchInput = styled.input`
    flex: 1;
    padding: 10px 12px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.borderRadius.small};
    font-size: 1rem;

    &:focus {
        outline: 2px solid ${({ theme }) => theme.colors.accent};
        border-color: ${({ theme }) => theme.colors.accent};
    }
`;

export const SearchButton = styled.button`
    padding: 10px 18px;
    border: none;
    border-radius: ${({ theme }) => theme.borderRadius.small};
    background-color: ${({ theme }) => theme.colors.primary};
    color: white;
    font-size: 1rem;

    &:hover {
        background-color: ${({ theme }) => theme.colors.secondary};
    }
`;