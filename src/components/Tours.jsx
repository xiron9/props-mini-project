import Card from "./Card";

const Tours = ({ tours, removetour, refreshTours }) => {
  return (
    <div className="tours-container">
      <h2>Plan with Nakul</h2>
      {tours.length === 0 ? (
        <div className="no-tours">
          <h3>No Tours Left! 😢</h3>
          <p>Looks like you've removed all the tours. Want to start over?</p>
          <button className="refresh-btn" onClick={refreshTours}>
            Refresh Tours
          </button>
        </div>
      ) : (
        <div className="cards-container"> {/* Add this class */}
          {tours.map((tour) => (
            <Card key={tour.id} {...tour} removetour={removetour} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Tours