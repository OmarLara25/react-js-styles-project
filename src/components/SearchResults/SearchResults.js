import Song from "../Song/Song";
import { SearchResultsContainer } from "./SearchResults.styles";

function SearchResults({ songs, onAddToLibrary }) {
    return (
        <SearchResultsContainer>
            {songs.map((song) => (
                <Song
                    key={song.id}
                    song={song}
                    onAddToLibrary={onAddToLibrary}
                />
            ))}
        </SearchResultsContainer>
    );
}

export default SearchResults;