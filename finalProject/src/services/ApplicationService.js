import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  updateDoc,
  where
} from "firebase/firestore";
import { db, waitForAuth } from "../Firebase";

const dbPath = "applications";

class ApplicationService {
  async ApplyJob(job) {
    try {
      const student = await waitForAuth();
      if (!student) {
        return 0;
      }

      const resumeQuery = query(
        collection(db, "ResumeUpload"),
        where("uid", "==", student.uid)
      );
      const resumeSnap = await getDocs(resumeQuery);

      if (resumeSnap.empty) {
        return 2;
      }

      const resume = resumeSnap.docs[0].data();

      const applicationQuery = query(
        collection(db, dbPath),
        where("studentId", "==", student.uid),
        where("jobId", "==", job.id)
      );
      const applicationSnap = await getDocs(applicationQuery);

      if (!applicationSnap.empty) {
        return 3;
      }

      let data = {
        studentId: student.uid,
        studentEmail: student.email,
        companyId: job.companyId || "",
        companyName: job.companyName || "",
        jobId: job.id,
        jobTitle: job.title,
        resumeUrl: resume.resumeUrl,
        status: "Pending",
        appliedDate: new Date(),
        resultPublished: false
      };

      await addDoc(collection(db, dbPath), data);
      return 1;
    } catch (err) {
      console.log(err);
      return 0;
    }
  }

  async getCompanyApplications() {
    try {
      const company = await waitForAuth();
      if (!company) {
        return [];
      }
      const q = query(
        collection(db, dbPath),
        where("companyId", "==", company.uid)
      );
      const snap = await getDocs(q);
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch (err) {
      console.log(err);
      return [];
    }
  }

  async getAllApplications() {
    try {
      const snap = await getDocs(collection(db, dbPath));
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch (err) {
      console.log(err);
      return [];
    }
  }

  async changeStatus(id, status, interviewDate, interviewTime, interviewMode, interviewLocation) {
    try {
      let obj = {
        status: status,
        interviewDate: interviewDate || "",
        interviewTime: interviewTime || "",
        interviewMode: interviewMode || "",
        interviewLocation: interviewLocation || "",
      };

      await updateDoc(doc(db, dbPath, id), obj);
      return 1;
    } catch (error) {
      console.log(error);
      return 0;
    }
  }

  async updateResultStatus(id, published = true) {
    try {
      await updateDoc(doc(db, dbPath, id), {
        resultPublished: published
      });
      return 1;
    } catch (err) {
      console.log(err);
      return 0;
    }
  }

  async withdrawApplication(id) {
    try {
      await deleteDoc(doc(db, dbPath, id));
      return 1;
    } catch (err) {
      console.log(err);
      return 0;
    }
  }

  async getApplicationStats() {
    try {
      const company = await waitForAuth();
      if (!company) {
        return { total: 0, pending: 0, rejected: 0, accepted: 0 };
      }
      const q = query(
        collection(db, dbPath),
        where("companyId", "==", company.uid)
      );
      const snap = await getDocs(q);
      const applications = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      return {
        total: applications.length,
        pending: applications.filter((item) => item.status === "Pending").length,
        rejected: applications.filter((item) => item.status === "Rejected").length,
        accepted: applications.filter((item) => item.status === "Accepted").length,
      };
    } catch (err) {
      console.log(err);
      return { total: 0, pending: 0, rejected: 0, accepted: 0 };
    }
  }
}

export default new ApplicationService();