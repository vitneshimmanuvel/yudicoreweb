import { Link } from 'react-router-dom'

export default function PageBanner({ title, description, breadcrumb }) {
  return (
    <section className="page-banner">
      <div className="container">
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>{breadcrumb || title}</span>
        </div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </section>
  )
}
