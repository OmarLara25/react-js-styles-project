import styled from "styled-components";

export const HeaderContainer = styled.header`
    text-align: center;
    margin-bottom: 30px;
`;

export const HeaderTitle = styled.h1`
    margin-bottom: 5px;
`;

export const HeaderSubtitle = styled.p`
    margin-top: 0;
    color: ${({ theme }) => theme.colors.textSecondary};
`;