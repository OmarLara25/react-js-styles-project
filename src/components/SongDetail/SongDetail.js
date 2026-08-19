import { useParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import {
    SongDetailContainer,
    SongDetailCard,
    SongDetailImage,
    SongDetailInfo,
    SongDetailDescription,
    SongDetailMessage
} from "./SongDetail.styles";

function SongDetail() {
    const { id } = useParams();

    const url = `/api/v1/json/2/album.php?m=${id}`;

    const { data, loading, error, refetch } = useFetch(url);

    if (loading) {
        return (
            <SongDetailMessage>
                Cargando...
            </SongDetailMessage>
        );
    }

    if (error) {
        return (
            <SongDetailMessage>
                <p>Hubo un problema al cargar los datos.</p>
                <button onClick={refetch}>
                    Reintentar
                </button>
            </SongDetailMessage>
        );
    }

    const album = data?.album?.[0];

    if (!album) {
        return (
            <SongDetailMessage>
                No se encontró información del álbum.
            </SongDetailMessage>
        );
    }

    return (
        <SongDetailContainer>
            <SongDetailCard>

                <SongDetailImage
                    src={album.strAlbumThumb}
                    alt={`Portada del álbum ${album.strAlbum}`}
                />

                <SongDetailInfo>
                    <h1>{album.strAlbum}</h1>

                    <p>
                        <strong>Artista:</strong> {album.strArtist}
                    </p>

                    <p>
                        <strong>Año:</strong>{" "}
                        {album.intYearReleased || "No disponible"}
                    </p>

                    <p>
                        <strong>Género:</strong>{" "}
                        {album.strGenre || "No disponible"}
                    </p>

                    <p>
                        <strong>Estilo:</strong>{" "}
                        {album.strStyle || "No disponible"}
                    </p>

                    <p>
                        <strong>País:</strong>{" "}
                        {album.strCountry || "No disponible"}
                    </p>

                    <SongDetailDescription>
                        <strong>Descripción:</strong>{" "}
                        {album.strDescriptionES ||
                            album.strDescriptionEN ||
                            "No hay descripción disponible."}
                    </SongDetailDescription>
                </SongDetailInfo>

            </SongDetailCard>
        </SongDetailContainer>
    );
}

export default SongDetail;