import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import ContactServices from "../../services/ContactServices";
import AuthServices from "../../services/AuthServices";

const contactServices = new ContactServices();

function ContactAdmin() {
  const [Name, setName] = useState(AuthServices.getCompanyName() || "");
  const [Domain, setDomain] = useState(AuthServices.getEmail() || "");
  const [Subject, setSubject] = useState("");
  const [Message, SetMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [myComplaints, setMyComplaints] = useState([]);

  const loadMyComplaints = async () => {
    const data = await contactServices.GetMyComplaints();
    setMyComplaints(data || []);
  };

  useEffect(() => {
    let active = true;
    contactServices.GetMyComplaints().then((data) => {
      if (active) setMyComplaints(data || []);
    });
    return () => {
      active = false;
    };
  }, []);

  const HandleForm = async (el) => {
    el.preventDefault();
    if (!Name.trim() || !Domain.trim() || !Subject.trim() || !Message.trim()) {
      toast.warning("Please fill in all fields.");
      return;
    }
    setSending(true);
    let data = {
      OrganizationName: Name.trim(),
      Domain: Domain.trim(),
      Subject: Subject.trim(),
      Message: Message.trim(),
    };
    let Result = await contactServices.Send(data);
    setSending(false);

    if (Result.success) {
      toast.success(`Complaint Submitted! ID: ${Result.complaintId}`);
      setSubject("");
      SetMessage("");
      loadMyComplaints();
    } else {
      toast.error("Failed to Send Message");
    }
  };

  return (
    <>
      <section
        className="section-hero overlay inner-page bg-image"
        style={{ backgroundImage: 'url("/images/company-hero.jpg")' }}
        id="home-section"
      >
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <h1 className="text-white font-weight-bold">Contact Admin</h1>
              <div className="custom-breadcrumbs">
                <Link to="/company">Home</Link> <span className="mx-2 slash">/</span>
                <span className="text-white">
                  <strong>Contact Admin</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="site-section" id="next-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 mb-5 mb-lg-0">
              <h3 className="mb-4">Raise a Support Ticket / Complaint</h3>
              <form className="p-4 border rounded bg-white shadow-sm" onSubmit={HandleForm}>
                <div className="form-group">
                  <label className="text-black" htmlFor="orgName">
                    Organization Name
                  </label>
                  <input
                    type="text"
                    id="orgName"
                    className="form-control"
                    value={Name}
                    onChange={(el) => setName(el.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="text-black" htmlFor="orgEmail">
                    Company Email / Domain
                  </label>
                  <input
                    type="email"
                    id="orgEmail"
                    className="form-control"
                    value={Domain}
                    onChange={(el) => setDomain(el.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="text-black" htmlFor="subject">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    className="form-control"
                    placeholder="Brief issue summary"
                    value={Subject}
                    onChange={(el) => setSubject(el.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="text-black" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    rows={5}
                    className="form-control"
                    placeholder="Describe your issue or query for the Placement Admin..."
                    value={Message}
                    onChange={(el) => SetMessage(el.target.value)}
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="btn btn-primary btn-md text-white w-100"
                >
                  {sending ? "Submitting..." : "Submit Complaint"}
                </button>
              </form>
            </div>

            <div className="col-lg-5 ml-auto">
              <div className="p-4 mb-4 bg-white border rounded shadow-sm">
                <h4 className="mb-3">Placement Cell Contact</h4>
                <p className="mb-0 font-weight-bold">Address</p>
                <p className="mb-3">CT Group of Institutions, Shahpur (Jalandhar)</p>
                <p className="mb-0 font-weight-bold">Phone</p>
                <p className="mb-3">+91 2323231414</p>
                <p className="mb-0 font-weight-bold">Email Address</p>
                <p className="mb-0">placement@campusconnect.edu</p>
              </div>
            </div>
          </div>

          <div className="row mt-5">
            <div className="col-12">
              <h3 className="mb-3">My Submitted Tickets &amp; Admin Replies</h3>
              {myComplaints.length === 0 ? (
                <div className="alert alert-light border">No tickets submitted yet.</div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-bordered table-hover bg-white">
                    <thead className="table-light">
                      <tr>
                        <th>ID</th>
                        <th>Subject</th>
                        <th>Message</th>
                        <th>Status</th>
                        <th>Admin Reply</th>
                      </tr>
                    </thead>
                    <tbody>
                      {myComplaints.map((c) => (
                        <tr key={c.id}>
                          <td><strong>{c.ComplaintId}</strong></td>
                          <td>{c.Subject}</td>
                          <td>{c.Message}</td>
                          <td>
                            <span
                              className={`badge ${
                                c.Status === "Resolved"
                                  ? "badge-success"
                                  : c.Status === "In Progress"
                                  ? "badge-primary"
                                  : "badge-warning"
                              }`}
                            >
                              {c.Status}
                            </span>
                          </td>
                          <td>
                            {c.AdminReply ? (
                              <span className="text-success font-weight-bold">{c.AdminReply}</span>
                            ) : (
                              <span className="text-muted">Awaiting reply</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ContactAdmin;
