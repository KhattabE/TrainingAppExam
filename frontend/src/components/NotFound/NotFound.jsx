import { Link } from 'react-router-dom'
import styles from './NotFound.module.css'

function NotFound({ home }) {
  return (
    <section className={styles.panel}>
      <h1>Siden findes ikke</h1>
      <Link to={home}>Til forsiden</Link>
    </section>
  )
}

export default NotFound
