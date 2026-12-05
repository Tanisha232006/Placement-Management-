import { Link, useNavigate, useParams } from "react-router-dom";
import { Payment } from "../Pay";
import "../../../styles/professional-theme.css";

function ChooseTemplate() {
  const nav = useNavigate();
  const { id } = useParams();
  const Templates = [
    {
      id: 1,
      name: "Modern Resume",
      image: "/images/resume img1.webp",
      price: 100,
    },
    {
      id: 2,
      name: "Professional Resume",
      image: "/images/resume img1.webp",
      price: 500,
    },
    {
      id: 3,
      name: "Simple Resume",
      image: "/images/resume img1.webp",
      price: 0,
    },
  ];

  const previewTemplate = (templateId) => {
    nav(`/previewresume/${id}?template=${templateId}&preview=true`);
  };

  const selectTemplate = (templateId) => {
    localStorage.setItem("selected template", templateId);
    nav(`/previewresume/${id}?template=${templateId}&preview=false`);
  };

  return (
    <div className="pro-theme">
      <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Choose Your Resume Template</h2>
        <Link to="/my-resumes" className="btn btn-outline-secondary btn-sm">
          Back to My Resumes
        </Link>
      </div>

      <div className="row">
        {Templates.map((e) => (
          <div className="col-md-4 mb-4" key={e.id}>
            <div className="card shadow h-100">
              <img
                src={e.image}
                className="card-img-top"
                alt={e.name}
                style={{ height: "140px", objectFit: "cover" }}
              />

              <div className="card-body text-center">
                <h5>{e.name}</h5>
                <h5 className="text-primary mb-3">
                  {e.price === 0 ? "Free" : `₹ ${e.price}`}
                </h5>

                <button
                  className="btn btn-outline-primary mr-2"
                  onClick={() => previewTemplate(e.id)}
                >
                  Preview
                </button>

                <button
                  className="btn btn-primary"
                  onClick={() => {
                    if (e.price === 0) {
                      selectTemplate(e.id);
                    } else {
                      Payment(e.price, () => {
                        selectTemplate(e.id);
                      });
                    }
                  }}
                >
                  Use Template
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
}
export default ChooseTemplate;
