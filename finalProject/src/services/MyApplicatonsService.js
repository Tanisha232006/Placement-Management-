import { collection, deleteDoc, doc, getDocs, query, where } from "firebase/firestore";
import { db, waitForAuth } from "../Firebase";

class MyApplicationsService {
  async getMyApplications() {
    try {
      const student = await waitForAuth();
      if (!student) {
        return [];
      }
      const q = query(
        collection(db, "applications"),
        where("studentId", "==", student.uid)
      );
      const snap = await getDocs(q);
      return snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
    } catch (err) {
      console.log(err);
      return [];
    }
  }

  async withdraw(id) {
    try {
      await deleteDoc(doc(db, "applications", id));
      return 1;
    } catch (err) {
      console.log(err);
      return 0;
    }
  }
}

export default new MyApplicationsService();