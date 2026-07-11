import { useNavigate, useParams } from "react-router-dom"

function ChooseTemplate(){

const nav=useNavigate()
const {id}=useParams()
const Templates=[
{
    id:1,
    name:"Modern Resume",
    image:"/public/images/resume img1.webp"

},
{
    id:2,
    name:"Professional Resume",
    image:"/public/images/resume img1.webp"

},

{
id:3,
name:"Simple Resume",
image:"/public/images/resume img1.webp"

}

]
const previewTemplate=(templateId)=>{
nav(`/previewresume/${id}?template=${templateId}&preview=true`);
0
}
const useTemplate=(templateId)=>{

localStorage.setItem("selected template",templateId)
nav(`/previewresume/${id}?template=${templateId}&preview=false`);

}



    return (
    <div className="container py-5">

      <h2 className="text-center mb-5">
        Choose Your Resume Template
      </h2>

      <div className="row">

        {Templates.map((e) => (

          <div className="col-md-4 mb-4" key={e.id}>

            <div className="card shadow h-100">

              <img
                src={e.image}
                className="card-img-top"
                alt={e.name}
                style={{ height: "100px", objectFit: "cover" }}
              />

              <div className="card-body text-center ">

                <h5>{e.name}</h5>

                <button
                  className="btn btn-outline-primary me-2"
                  onClick={() => previewTemplate(e.id)}
                >
                  Preview
                </button>

                <button
                  className="btn btn-success mx-3"
                  onClick={() => useTemplate(e.id)}
                >
                  Use Template
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}
export default ChooseTemplate