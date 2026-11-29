// Creamos el componente de la lista de resultados de enlaces por filtros
const LinksListComponent = (props) => {
    const { links, seeMore, onCreate, showEmpty = true } = props;

    return (
        <section className="results-list-container">
            <div className="section-heading">
                <h2>Mis enlaces</h2>
                <button className="primary-button" onClick={onCreate}>+ Crear enlace</button>
            </div>
            {showEmpty && links.length === 0 && <p className="status-message">No hay enlaces en esta categoría.</p>}
            <div className="links-grid">
                {links.map(link => (
                    <article key={link._id} className="link-card">
                        <h3>{link.title}</h3>
                        <p>{link.description}</p>
                        <button onClick={() => seeMore(link._id)}>Ver más</button>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default LinksListComponent;
