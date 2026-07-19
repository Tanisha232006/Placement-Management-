import {
  addDoc,
  collection,
  doc,
  getDocs,
  query,
  updateDoc,
  where
} from "firebase/firestore";
import { auth, db } from "../Firebase";
const dbPath = "applications";
class ApplicationService {

  async ApplyJob(job) {

    try {

      // Logged-in Student
      const student = auth.currentUser;

      if (!student) {
        return 0;
      }

      // Check whether student uploaded resume

      const resumeQuery = query(
        collection(db, "ResumeUpload"),
        where("uid", "==", student.uid)
      );

      const resumeSnap = await getDocs(resumeQuery);

      if (resumeSnap.empty) {
        return 2;
      }

      // Get Resume Data

      const resume = resumeSnap.docs[0].data();

      // Check Already Applied

      const applicationQuery = query(
        collection(db, dbPath),
        where("studentId", "==", student.uid),
        where("jobId", "==", job.id)
      );

      const applicationSnap = await getDocs(applicationQuery);

      if (!applicationSnap.empty) {
        return 3;
      }

      // Save Application

      let data = {
        studentId: student.uid,
        studentEmail: student.email,
        companyId: job.companyId,
        jobId: job.id,
        jobTitle: job.title,
        resumeUrl: resume.resumeUrl,
        status: "Pending",
        appliedDate: new Date(),

         resultPublished:false
      };

      await addDoc(collection(db, dbPath), data);

      return 1;

    }

    catch (err) {

      console.log(err);

      return 0;

    }

  }



  async getCompanyApplications() {

    try {

        const company = auth.currentUser;

        if (!company) {
            return [];
        }
        const q = query(
            collection(db, "applications"),
            where("companyId", "==", company.uid)
        );
        const snap = await getDocs(q);
        let data = snap.docs.map((doc) => {
            return {
                id: doc.id,
                ...doc.data()
            };
        });

        return data;

    }
    catch (err) {
        console.log(err);
        return [];
    }

}

async changeStatus(id,status,interviewDate,interviewTime,interviewMode,interviewLocation){
try {

            let obj = {
                status: status,
                interviewDate:interviewDate,
                interviewTime:interviewTime,
                interviewMode:interviewMode,
                interviewLocation:interviewLocation,

            }

            await updateDoc(doc(db, dbPath,id), obj)
            return 1
        } catch (error) {
            console.log(error);

        }
    }
   
async updateResultStatus(id) {

    try {

        await updateDoc(doc(db, "applications", id), {
            resultPublished: true
        });

        return 1;

    } catch (err) {

        console.log(err);
        return 0;

    }

}
async getApplicationStats() {

    try {

        const company = auth.currentUser;

        if (!company) {
            return null;
        }

        const q = query(
            collection(db, dbPath),
            where("companyId", "==", company.uid)
        );

        const snap = await getDocs(q);

        const applications = snap.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        return {
            total: applications.length,

            pending: applications.filter(
                item => item.status === "Pending"
            ).length,

          

            rejected: applications.filter(
                item => item.status === "Rejected"
            ).length,

            accepted: applications.filter(
                item => item.status === "Accepted"
            ).length,
        };

    } catch (err) {

        console.log(err);

        return {
            total: 0,
            pending: 0,
            rejected: 0,
            accepted: 0
        };

    }

}
}



export default new ApplicationService();