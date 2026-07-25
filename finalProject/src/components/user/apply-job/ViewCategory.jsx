import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import "./CateJob.css"
import CategoryServices from '../../../services/CategoryServices';
import AuthServices from '../../../services/AuthServices';

function ViewCategory() {

    const [load, setLoad] = useState(false);
    const [Data, setData] = useState([]);

    const isLogin = AuthServices.getIsLogin();
    const userType = Number(AuthServices.getUserType());

    useEffect(() => {
        fetchData()
    }, [])
    const fetchData = async () => {
        try {
            let res = await CategoryServices.All()
            setData(res)
        }
        catch (err) {
            console.log(err);

        } finally {
            setLoad(true)
        }
    }
    return (
        <>


            {/* Hero Section */}
            <section
                className="section-hero overlay inner-page bg-image"
                style={{ backgroundImage: 'url("images/hero_1.jpg")' }}
            >
                <div className="container">
                    <div className="row">
                        <div className="col-md-7">
                            <h1 className="text-white fw-bold">View Category</h1>

                            <div className="custom-breadcrumbs">
                                <Link to="/">Home</Link>
                                <span className="mx-2">/</span>
                                <span className="text-white">
                                    <strong>View Category </strong>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <section className="Cate-section">
                <div className="container">
                    <div className="row">
                        {Data.map((el, i) => (
                            <div
                                className="col-lg-4 col-md-6 mb-4"
                                key={el.id}
                            >
                                <div className="card Cate-card h-100">

                                    <div className="overflow-hidden">
                                        <img
                                            src={el.image}
                                            alt={el.CategoryName}
                                            className="Cate-img"
                                        />
                                    </div>

                                    <div className="card-body text-center">
                                        <small className="text-primary fw-bold">
                                            {el.CreatedAt}
                                        </small>

                                        <h5 className="mt-3">
                                            {el.CategoryName}
                                        </h5>

                                        <p>{el.Description}</p>

                                        {!isLogin ? (<Link
                                            to="/login"
                                            className="btn btn-outline-danger px-4"
                                        >
                                            Login to View Jobs →
                                        </Link>

                                        ) : (userType == 2) ? (<Link
                                            to={`/company/addjobs`}
                                            // /${el.id}
                                            className="btn btn-success px-4"

                                        > Add Related Job →
                                        </Link>) :
                                            userType === 3 ? (

                                                <Link
                                                    to={`/jobs/category/${el.id}`}
                                                    className="btn btn-outline-primary px-4"
                                                >
                                                    Related Jobs →
                                                </Link>

                                            ) : (

                                                <Link
                                                    to="/login"
                                                    className="btn btn-outline-danger px-4"
                                                >
                                                    Login →
                                                </Link>

                                            )


                                        }
                                    </div>

                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="text-center mt-5">
                        <nav>
                            <ul className="pagination justify-content-center">
                                <li className="page-item">
                                    <Link className="page-link" to="#">
                                        Previous
                                    </Link>
                                </li>

                                <li className="page-item active">
                                    <Link className="page-link" to="#">
                                        1
                                    </Link>
                                </li>

                                <li className="page-item">
                                    <Link className="page-link" to="#">
                                        2
                                    </Link>
                                </li>

                                <li className="page-item">
                                    <Link className="page-link" to="#">
                                        3
                                    </Link>
                                </li>

                                <li className="page-item">
                                    <Link className="page-link" to="#">
                                        Next
                                    </Link>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>
            </section>
        </>
    );
}

export default ViewCategory
