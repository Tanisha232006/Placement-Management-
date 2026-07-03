import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function ViewJobs() {
  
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
                                          <th scope="col">Status</th>
                                          <th scope="col">Delete</th>
  
  
  
  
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
                                                      <td>{el.status? "Active":"Blocked"}</td>
                                                      <td>
                                                          <button className="btn btn-danger" onClick={() => deleteCategory(el.id)}>
                                                              Delete
                                                          </button>
                                                      </td>
                                                  </tr>
                                          </>
                                          })
                                      }
                                  </tbody>
                              </table>
  
                             
                          </div>
                      </div>
                  </div>
              </section>
          </>
      )
}

export default ViewJobs
