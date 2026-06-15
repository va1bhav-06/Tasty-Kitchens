import './index.css'

const NotFound = () => (
  <div className="notfound-container">
    <div className="notfound-sub-container">
      <img
        src="https://res.cloudinary.com/deejwsc4b/image/upload/v1781094099/not_found_img_p8pbdb.png"
        alt="not found"
      />
      <h1 className="notfound-heading">Page Not Found</h1>
      <p className="notfound-desc">
        We are sorry, the page you requested could not be found.
        <br />
        Please go back to the homepage
      </p>
      <button className="logout-btn">Home Page</button>
    </div>
  </div>
)

export default NotFound
