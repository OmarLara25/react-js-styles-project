import Song from "../Song/Song";
import {
    LibraryContainer,
    LibraryTitle
} from "./Library.styles";

function Library({ songs }) {
    return (
        <LibraryContainer>
            <LibraryTitle>Mi biblioteca</LibraryTitle>

            {songs.map((song) => (
                <Song
                    key={song.id}
                    song={song}
                />
            ))}
        </LibraryContainer>
    );
}

export default Library;