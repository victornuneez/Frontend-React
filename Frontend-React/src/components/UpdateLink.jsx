import { useState, useEffect } from 'react';
import { getLinksDetails, updateLink } from '../api/api.js';

const UpdateLinkComponent = (props) => {
    const { linkId, onLinkUpdateSuccess, onBack } = props;

    // Estos estados guardan los datos actuales que quieren editar y tambien guardan los nuevos datos de cada input.
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const [title, setTitle] = useState("");
    const [url, setUrl] = useState("");
    const [description, setDescription] = useState("");


    // Este effect se encargara de traer los datos actuales que se quieren modificar en el formulario
    useEffect(() => {
        let active = true;
        const loadLinkData = async () => {
            try {
                const data = await getLinksDetails(linkId);
                if (!active) return;
                setTitle(data.title);
                setUrl(data.url);
                setDescription(data.description);

            } catch (error) {
                if (active) setErrorMessage(error.message);
            } finally {
                if (active) setLoading(false);
            }
        };

        loadLinkData();
        return () => { active = false; };
    }, [linkId]); //

    
    const handleSubmit = async (event) => {
        event.preventDefault();
        setErrorMessage(''); // Evitamos que la pagina se refresque solo por el submit

        try {
            const response = await updateLink(linkId, title, url, description);
            alert('Datos del enlace actualizados correctamente');
            const dataUpdate = response;

            onLinkUpdateSuccess(dataUpdate);
        
        } catch(error) {
            setErrorMessage(error.message);
        }
    };

    // Usamos esta condicional para evitar que se muestren los inputs sin los datos a editar
    if (loading) return <p className='status-message'>Cargando...</p>;

    return (
        <div className='edit-form-container'>
            <button onClick={onBack}>Volver al inicio</button>
            <h2>Editar enlace</h2>
            {errorMessage && <p className='error-message' role='alert'>{errorMessage}</p>}
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor='edit-title'>Titulo:</label>
                    <input id='edit-title' type='text' value={ title } onChange={(event) => setTitle(event.target.value)} required></input>
                </div>
                <div>
                    <label htmlFor='edit-url'>URL:</label>
                    <input id='edit-url' type='text' value={ url } onChange={(event) => setUrl(event.target.value)} required></input>
                </div>
                <div>
                    <label htmlFor='edit-description'>Descripcion:</label>
                    <input id='edit-description' type='text' value={ description } onChange={(event) => setDescription(event.target.value)} required></input>
                </div>

                <button type='Submit'>Guardar Cambios</button>
            </form>
        </div>
    );
};

export default UpdateLinkComponent;