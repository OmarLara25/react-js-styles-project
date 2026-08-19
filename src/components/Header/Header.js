import {
    HeaderContainer,
    HeaderTitle,
    HeaderSubtitle
} from "./Header.styles";

function Header() {
    return (
        <HeaderContainer>
            <HeaderTitle>Biblioteca Musical</HeaderTitle>
            <HeaderSubtitle>
                Mi colección de canciones favoritas
            </HeaderSubtitle>
        </HeaderContainer>
    );
}

export default Header;