import {
    SearchForm,
    SearchInput,
    SearchButton
} from "./SearchBar.styles";

function SearchBar({ searchTerm, onSearchTermChange, onSearch }) {
    return (
        <SearchForm onSubmit={onSearch}>
            <SearchInput
                type="text"
                value={searchTerm}
                onChange={(event) => onSearchTermChange(event.target.value)}
                placeholder="Buscar artista..."
            />

            <SearchButton type="submit">
                Buscar
            </SearchButton>
        </SearchForm>
    );
}

export default SearchBar;