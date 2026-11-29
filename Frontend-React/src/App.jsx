import TagsFilterComponent from "./components/TagsFilter.jsx";
import LinksListComponent from "./components/LinksList.jsx";
import LinkDetailsComponent from "./components/LinkDetails.jsx";
import UpdateLinkComponent from "./components/UpdateLink.jsx";
import CreateLinkComponent from "./components/CreateLink.jsx";

import { useState, useEffect } from "react";
import { getTags, getLinks, deleteLink } from './api/api.js';

const App = () => {

  const [tags, setTags] = useState([]) // variable de estado de los tag iniciales
  const [selectedTag, setSelectedTag] = useState("Todos") // varaible de estado de los tags seleccionados para filtrar.
  const [links, setLinks] = useState([]);
  const [revision, setRevision] = useState(0);
  const [loadError, setLoadError] = useState("");
  const [tagError, setTagError] = useState("");
  const [loading, setLoading] = useState(true); // variable de estado de los enlaces.
  
  const [seeMoreID, setSeeMoreID] = useState(null) // variable de estado que guarda el id del enlace que queremos ver a detalle.
  const [updateLinkID, setUpdateLinkID] = useState(null) // guarda el id del enlace que el usuario quiere guardar.
  const [createLinkForm, setCreateLinkForm] = useState(false); // estado para mostrar el formulario de crear enlace.
  
  // EFECTO 1: para obtener las tags de la base de datos una vez renderizado el componente
  useEffect(() => {
    let active = true;
    const loadTags = async () => {
      if (active) setTagError("");
      try {
        const data = await getTags();
        if (active) setTags(data);
      
      } catch (error) {
        if (active) setTagError("No se pudieron cargar las etiquetas. Comprobá la conexión con la API.");
      }
    }

    loadTags(); //Ejecutamos la funcion
    return () => { active = false; };
  }, [revision]) // Volvemos a cargar las etiquetas al crear o editar un enlace.
  
  // EFECTO 2: para obtener los enlaces de la base de datos 
  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError("");
    const loadLinks = async () => {
      try {
        const data = await getLinks(selectedTag);
          if (active) setLinks(data);
      
      } catch (error) {
        if (active) setLoadError("No se pudieron cargar los enlaces. Comprobá la conexión con la API.");
      } finally {
        if (active) setLoading(false);
      }
    };

    loadLinks(); //Ejecutamos la funcion
    return () => { active = false; };
  }, [selectedTag, revision]) // Cada vez que cambie el valor de esta variable de estado se ejecutar este useEffect.

  const handleFilter = (id) => {
    let dataFilter;
    if(id === 'Todos') {
      dataFilter = 'Todos'
    
    } else {
      dataFilter = id;
    }

    setSelectedTag(dataFilter); // Le asignamos a la variable de estado tag, el valor de la etiquetada seleccionada
  };

  const handleSeeMore = (id) => {
    setSeeMoreID(id);
  };

  const handleBackButton = () => {
    setSeeMoreID(null) // Al pasar null, cambia la condicion y destruye el componente de detalle y vuelve a renderizar el del filtro y resultados.
    setCreateLinkForm(false)
    setUpdateLinkID(null)
  };

  const handleDeleteLink = async (id) => {
    try {
      await deleteLink(id);
      alert('Enlace eliminado correctamente')
      // Creamos un nuevo array con los links que no sean igual al id del enlace eliminado.
      setLinks(current => current.filter(link => link._id !== id)) // Guardamos el nuevo array filtrado en la variable de estado para renderizar de nuevo la vista sin recargar la pagina.
      setSeeMoreID(null)
      
    } catch (error) {
      alert('No se pudo eliminar el enlace. Intentá nuevamente.');
    }
  }
  // Funcion para controlar la vista del formulario de edicion.
  const handleEditButton = (id) => {
    setSeeMoreID(null);
    setUpdateLinkID(id);
  }

  // Actualiza la lista desde el backend respetando el filtro seleccionado.
  const handleUpdateLink = () => {
    setUpdateLinkID(null);
    setRevision(current => current + 1);
  };

  // Funcion para mostrar el formulario de crear un enlace en pantalla.
  const handleCreateLinkForm = () => {
    setCreateLinkForm(true);
  };

  // Recarga los enlaces y etiquetas al crear un recurso.
  const handleCreateLink = () => {
    setRevision(current => current + 1);
    setCreateLinkForm(false);
  };


  if(createLinkForm) {
    return (
      <CreateLinkComponent onCreateLink ={handleCreateLink} onBack = {handleBackButton} />
    )
  }

  // Si hay un id en la variable de estado de ver mas entonces se renderiza esta vista.
  if(seeMoreID) {
    return (
      <div className="app-container">
        <LinkDetailsComponent 
        linkID = {seeMoreID} 
        onBack = {handleBackButton} 
        onDelete = {handleDeleteLink}
        onUpdate = {handleEditButton}
        />
      </div>
            )

    } 
  
// Si hay un id en la variable de estado de actualizar los datos de un enlace entonces se renderiza el formulario de actualizacion. 
  if(updateLinkID) {
    return (
      <div className="app-container">
        <UpdateLinkComponent 
        linkId = {updateLinkID}
        onLinkUpdateSuccess = {handleUpdateLink}
        onBack = {handleBackButton}
        />

      </div>
    )
  }
  
  else {
    return (
      <>
        <TagsFilterComponent 
        tags={tags} 
        filter={handleFilter} selectedTag={selectedTag}/>

        {tagError && <p className="error-message" role="alert">{tagError}</p>}
        {loadError && <p className="error-message" role="alert">{loadError}</p>}
        {loading && <p className="status-message" role="status">Cargando enlaces...</p>}
        <LinksListComponent  
        links = {loading || loadError ? [] : links}
        showEmpty={!loading && !loadError} 
        seeMore = {handleSeeMore} 
        onCreate = {handleCreateLinkForm}
        />
      </>
          )
        }

}

export default App;

