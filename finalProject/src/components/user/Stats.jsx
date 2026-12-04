import { useEffect, useState } from "react";
import { FaUserGraduate, FaBuilding, FaBriefcase, FaAward } from "react-icons/fa";
import { motion } from "framer-motion";
import "./Stats.css";
import UserServices from "../../services/UserServices";
import AddJobService from "../../services/AddJobService";
import ResultService from "../../services/ResultService";

function Stats() {
  const [counts, setCounts] = useState({
    students: 0,
    companies: 0,
    jobs: 0,
    placements: 0,
  });

  const loadStats = async () => {
    try {
      const [users, jobs, results] = await Promise.all([
        UserServices.getAllUsers(),
        AddJobService.Show(),
        ResultService.getAllResults(),
      ]);

      setCounts({
        students: users.filter((u) => Number(u.UserType) === 3).length,
        companies: users.filter((u) => Number(u.UserType) === 2).length,
        jobs: jobs.length,
        placements: results.filter((r) => r.result === "Selected").length,
      });
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const stats = [
    {
      icon: <FaUserGraduate />,
      title: "Students",
      value: counts.students,
    },
    {
      icon: <FaBuilding />,
      title: "Companies",
      value: counts.companies,
    },
    {
      icon: <FaBriefcase />,
      title: "Jobs Posted",
      value: counts.jobs,
    },
    {
      icon: <FaAward />,
      title: "Placements",
      value: counts.placements,
    },
  ];

  return (
    <section className="stats-section">
      <div className="container">
        <h2 className="text-center mb-5">Platform Live Statistics</h2>

        <div className="row">
          {stats.map((item, index) => (
            <div className="col-lg-3 col-md-6 mb-4" key={index}>
              <motion.div whileHover={{ y: -10 }} className="stats-card">
                <div className="stats-icon">{item.icon}</div>
                <h3>{item.value}</h3>
                <p>{item.title}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;
