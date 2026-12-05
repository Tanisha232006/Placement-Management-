import { useEffect, useState } from "react";
import ResultService from "../../services/ResultService";
import { Link } from "react-router-dom";
import { FaTrophy } from "react-icons/fa";

function Results() {
  const [result, setresult] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchResult = async () => {
    setLoading(true);
    let data = await ResultService.getMyResults();
    setresult(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  useEffect(() => {
    fetchResult();
  }, []);

  return (
    <>
      <section
        className="section-hero overlay inner-page bg-image"
        style={{ backgroundImage: 'url("/images/hero_1.jpg")' }}
        id="home-section"
      >
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <h1 className="text-white font-weight-bold">My Results</h1>
              <div className="custom-breadcrumbs">
                <Link to="/">Home</Link> <span className="mx-2 slash">/</span>
                <span className="text-white">
                  <strong>My Results</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container my-5">
        <h2 className="mb-4">Interview &amp; Placement Results</h2>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status" />
          </div>
        ) : result.length === 0 ? (
          <div className="alert alert-info text-center py-4">
            <h5>No Results Published Yet</h5>
            <p className="mb-0">Results from your completed interviews will appear here.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-bordered table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Job Title</th>
                  <th>Result</th>
                  <th>Remarks</th>
                </tr>
              </thead>
              <tbody>
                {result.map((el, index) => (
                  <tr key={el.id}>
                    <td>{index + 1}</td>
                    <td><strong>{el.jobTitle}</strong></td>
                    <td>
                      {el.result === "Selected" ? (
                        <span className="badge badge-success px-3 py-2">Selected</span>
                      ) : (
                        <span className="badge badge-danger px-3 py-2">{el.result}</span>
                      )}
                    </td>
                    <td>
                      <FaTrophy className="mr-2 text-success" />
                      {el.remarks || "No remarks"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

export default Results;
