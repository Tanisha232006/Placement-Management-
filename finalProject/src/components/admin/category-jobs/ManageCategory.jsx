import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import CategoryServices from '../../../services/CategoryServices';
import { toast } from 'react-toastify';

function ManageCategory() {

    const [load, setLoad] = useState(false);
    const [Data, setData] = useState([])

    useEffect(() => {
        FetchData()
    }, [])

    const FetchData = async () => {
        let data = await CategoryServices.All()

        
        setData(data)
    }

     const deleteCategory=async(id)=>{
        let res=await CategoryServices.deleteCategory(id)

        if(res){
            toast.success("Category Deleted Successfully")
        }
        else{
            toast.error("Failed to Delete Category")
        }
     }
   FetchData()
    return (
        <>
            <section
                className="section-hero overlay inner-page bg-image"
                style={{ backgroundImage: 'url("images/hero_1.jpg")' }}
                id="home-section"
            >
                <div className="container">
                    <div className="row">
                        <div className="col-md-7">
                            <h1 className="text-white font-weight-bold">Manage Category</h1>
                            <div className="custom-breadcrumbs">
                                <Link to="/Admin_Home">Home</Link> <span className="mx-2 slash">/</span>
                                <span className="text-white">
                                    <strong>Manage Category</strong>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="site-section" id="next-section">

                <div className="container">

                    <div className="row justify-content-center">
                        <div className="col-lg-6 mb-5 mb-lg-0">
                            <table className="table table-striped">
                                <thead>
                                    <tr>
                                        <th scope="col">S.No</th>
                                        <th scope="col">Category Name</th>
                                        <th scope="col">Description</th>
                                        <th scope="col">Image</th>
                                        
                                        <th scope="col">Status</th>
                                        <th scope="col">Delete</th>
                                        <th scope="col">Update</th>





                                    </tr>
                                </thead>
                                <tbody>
                                    {

                                        Data.map((el, i) => {
                                            
                                        return<>
                                                <tr>
                                                    <th scope="row">{i + 1}</th>
                                                    <td>{el.CategoryName}</td>
                                                    <td>{el.Description}</td>
                                                                                <td><img width={100} src={el.image} alt="" /></td>

                                                    <td>{el.status? "Active":"Blocked"}</td>
                                                    <td>
                                                        <button className="btn btn-danger" onClick={() => deleteCategory(el.id)}>
                                                            Delete
                                                        </button>
                                                    </td>
                                                <td><Link to={"/admin/updatecategory/"+el.id}className="btn btn-success" >Update</Link></td>
                        
                                                </tr>
                                        </>
                                        })
                                    }
                                </tbody>
                            </table>

                            {/* No need */}
                            {/* <form action="#" 
          onSubmit={HandleForm}
          className="" >
            <div className="row form-group">
             
            </div>
            <div className="row form-group">
              <div className="col-md-12">
                <label className="text-black" htmlFor="category">
                  Category 
                </label>
                <input 
                type="text" id="category" className="form-control"
                value= {name}
                onChange={(e)=>{
                 setname(e.target.value)
                }}
                
                />
              </div>
            </div>
          
            <div className="row form-group">
              <div className="col-md-12">
                <label className="text-black" htmlFor="description">
                  Description
                </label>
                <input
                type="text"
                  name="message"
                  id="message"
                  cols={30}
                  rows={7}
                  className="form-control"
                  placeholder="Write Description of added Category"
                  
                  
                  value= {description}
                onChange={(e)=>{
                 setDescription(e.target.value)}}
                />
              </div>
            </div>
            <div className="row form-group">
              <div className="col-md-12">
                <input
                  type="submit"
                  value="Create Category"
                  className="btn btn-primary btn-md text-white"
                    
                
                />
              </div>
            </div>
          </form> */}
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default ManageCategory
