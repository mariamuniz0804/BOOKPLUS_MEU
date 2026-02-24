import styles from "./Titulo.module.css";

export default function Titulo() {
    return (
        <section className={styles.container}>

            <div>
                <p className={styles.subtitulo}>NOVIDADES</p>
                <h2 className={styles.titulo}>Destaques da Semana</h2>
            </div>
            <div className={styles.linha}>
                <p>A</p>
            </div>
        </section>
    );
}