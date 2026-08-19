import { Link } from "react-router-dom";
import {
    SongContainer,
    SongTitle,
    SongInfo,
    SongButton
} from "./Song.styles";

function Song({ song, onAddToLibrary }) {
    return (
        <SongContainer $hasAction={!!onAddToLibrary}>
            <SongTitle>{song.titulo}</SongTitle>

            <SongInfo>
                Artista: {song.artista}
            </SongInfo>

            <SongInfo>
                Álbum: {song.album}
            </SongInfo>

            <SongInfo>
                Año: {song.anio}
            </SongInfo>

            <Link to={`/song/${song.id}`}>
                Ver detalles
            </Link>

            {onAddToLibrary && (
                <SongButton onClick={() => onAddToLibrary(song)}>
                    Agregar a mi biblioteca
                </SongButton>
            )}
        </SongContainer>
    );
}

export default Song;