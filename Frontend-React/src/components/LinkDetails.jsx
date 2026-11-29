import { useState, useEffect } from "react";
import { getLinksDetails, addComment, addVote } from "../api/api.js";

const LinkDetailsComponent = (props) => {
    const { linkID, onBack, onDelete, onUpdate } = props;

    const [link, setLink] = useState(null);
    const [errorMessage, setErrorMessage] = useState('');
    // Guardamos el comentario que ingreso el usuario en el estado, para usarlo y actualizar la lista de comentarios.
    const [commentText, setCommentText] = useState('');

    useEffect(() => {
        let active = true;
        const loadDetails = async () => {
            try {
                const data = await getLinksDetails(linkID);
                if (active) setLink(data);
            
            } catch (error) {
                if (active) setErrorMessage(error.message);
            } 
        }
        loadDetails();
        return () => { active = false; };
    }, [linkID]) // Cada vez que cambie el valor de la prop linkid se vuelve a ejecutar este useEffect.

    // Funcion que se ejecuta cuando se hace click en el boton de votar.
    const handleVote = async () => {
        setErrorMessage('');
        try {
            const updateVote = await addVote(linkID);
            setLink(current => ({
                ...current, // spread operator, esto copia todos los datos del enlace.(title, cat, descrip, url, etc)
                vote:updateVote.vote // solo vamos a sobreescribir el voto.
            }));
        }catch (error) {
            setErrorMessage(error.message);
        }
    };

    const handleComment = async () => {
        setErrorMessage('');
        try {
            const updateComments = await addComment(linkID, commentText);
            setLink(current => ({
                ...current,
                comments: updateComments.comments
            }));
            setCommentText(''); // El input esta conectado al estado, cuando el estado queda vacio el input se vacia tambien automaticamente.
        
        } catch(error) {
            setErrorMessage(error.message);
        }
    };

    // React renderiza el componente antes de que termine el fetch.
    // Problema intentar usar los datos(link) antes de que lleguen. 
    // Solucion: esta condicional evita que react use link, mientras todavia es null.
    if(!link) {
        return (
            <div><button onClick={onBack}>Volver al inicio</button><p className={errorMessage ? 'error-message' : 'status-message'}>{errorMessage || 'Cargando...'}</p></div>
        )
    }

    return (
        <div className="link-detail-container">
            <button onClick={onBack}>Volver al inicio</button>

            <h2>{link.title}</h2>
            <p><strong>Categoria:</strong> {link.tag?.name ?? 'Sin etiqueta'}</p>
            <p><strong>Descripcion:</strong> {link.description}</p>
            <p><strong>URL:</strong></p>{/^https?:\/\//i.test(link.url) ? <a href={link.url} target="_blank" rel="noopener noreferrer">{link.url}</a> : <span>{link.url}</span>}

            <div className="more-info">
                {errorMessage && <p className="error-message" role="alert">{errorMessage}</p>}
                <button className="tag-button" onClick={handleVote}>Votar {link.vote} </button>
                <button className="tag-button" onClick={() => onUpdate(linkID)}>Editar</button>
                <button className="danger-button" onClick={() => onDelete(linkID)}>Eliminar</button>
                <h3><strong>Comentarios:</strong></h3>
                <ul>
                    {link.comments.map((comment, index) => (
                        <li key={index}>{comment}</li>
                    ))}
                </ul>
                <label htmlFor="comment">Nuevo comentario</label>
                <textarea id="comment" maxLength={100} placeholder="Escribe un comentario" value={commentText} onChange={(event) => setCommentText(event.target.value)}></textarea>
                <button disabled={!commentText.trim()} onClick={handleComment}>Comentar</button>
            </div>
        </div>
    )
}

export default LinkDetailsComponent;
