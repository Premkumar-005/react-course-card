import "./CourseCard.css";

function CourseCard() {

  const confirm = (course) => {
    console.log("Purchased:", course);
  };

  return (
    <div className="container">

      <div className="card">
        <h2>⚛ React JS</h2>
        <p>Instructor: <b>Virat</b></p>
        <p>Duration: 5 Weeks</p>
        <p>Rating: 4/5</p>
        <p>Fee: $100</p>
        <button onClick={() => confirm("React JS")}>
          Buy Now
        </button>
      </div>

      <div className="card">
        <h2>🐍 Python</h2>
        <p>Instructor: <b>Dhoni</b></p>
        <p>Duration: 8 Weeks</p>
        <p>Rating: 4.5/5</p>
        <p>Fee: $90</p>
        <button onClick={() => confirm("Python")}>
          Buy Now
        </button>
      </div>

      <div className="card">
        <h2>☕ Java</h2>
        <p>Instructor: <b>Rohith</b></p>
        <p>Duration: 10 Weeks</p>
        <p>Rating: 4.3/5</p>
        <p>Fee: $85</p>
        <button onClick={() => confirm("Java")}>
          Buy Now
        </button>
      </div>

      <div className="card">
        <h2>📊 Data Structures</h2>
        <p>Instructor: <b>Prem</b></p>
        <p>Duration: 7 Weeks</p>
        <p>Rating: 4.3/5</p>
        <p>Fee: $90</p>
        <button onClick={() => confirm("Data Structures")}>
          Buy Now
        </button>
      </div>

      <div className="card">
        <h2>🌐 Web Development</h2>
        <p>Instructor: <b>David</b></p>
        <p>Duration: 6 Weeks</p>
        <p>Rating: 4.8/5</p>
        <p>Fee: $110</p>
        <button onClick={() => confirm("Web Development")}>
          Buy Now
        </button>
      </div>

    </div>
  );
}

export default CourseCard;