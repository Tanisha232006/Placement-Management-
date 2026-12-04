import { addDoc, collection, deleteDoc, doc, getDocs, query, where } from "firebase/firestore";
import { db, waitForAuth } from "../Firebase";

const dbPath = "savedJobs";

class SavedJobService {
  async saveJob(job) {
    try {
      const student = await waitForAuth();
      if (!student) return 0;

      const existing = query(
        collection(db, dbPath),
        where("studentId", "==", student.uid),
        where("jobId", "==", job.id)
      );
      const snap = await getDocs(existing);
      if (!snap.empty) return 2;

      await addDoc(collection(db, dbPath), {
        studentId: student.uid,
        jobId: job.id,
        title: job.title || "",
        companyName: job.companyName || "",
        location: job.location || "",
        type: job.type || "",
        salary: job.salary || "",
        deadline: job.deadline || "",
        Image: job.Image || "",
        savedAt: new Date(),
      });
      return 1;
    } catch (err) {
      console.log(err);
      return 0;
    }
  }

  async getSavedJobs() {
    try {
      const student = await waitForAuth();
      if (!student) return [];

      const q = query(collection(db, dbPath), where("studentId", "==", student.uid));
      const snap = await getDocs(q);
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch (err) {
      console.log(err);
      return [];
    }
  }

  async removeSavedJob(savedDocId) {
    try {
      await deleteDoc(doc(db, dbPath, savedDocId));
      return 1;
    } catch (err) {
      console.log(err);
      return 0;
    }
  }
}

export default new SavedJobService();
