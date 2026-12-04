import { addDoc, collection, deleteDoc, doc, getDocs, query, updateDoc, where } from "firebase/firestore";
import { db, waitForAuth } from "../Firebase";

class ResultService {
  async AddResult(data) {
    try {
      await addDoc(collection(db, "results"), data);
      return 1;
    } catch (err) {
      console.log(err);
      return 0;
    }
  }

  async getCompanyResults() {
    try {
      const company = await waitForAuth();
      if (!company) {
        return [];
      }
      const q = query(
        collection(db, "results"),
        where("companyId", "==", company.uid)
      );
      const snap = await getDocs(q);
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch (err) {
      console.log(err);
      return [];
    }
  }

  async getAllResults() {
    try {
      const snap = await getDocs(collection(db, "results"));
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch (err) {
      console.log(err);
      return [];
    }
  }

  async deleteResult(id) {
    try {
      await deleteDoc(doc(db, "results", id));
      return 1;
    } catch (err) {
      console.log(err);
      return 0;
    }
  }

  async editResult(id, data) {
    try {
      await updateDoc(doc(db, "results", id), data);
      return 1;
    } catch (err) {
      console.log(err);
      return 0;
    }
  }

  async getMyResults() {
    try {
      const student = await waitForAuth();
      if (!student) {
        return [];
      }
      const q = query(
        collection(db, "results"),
        where("studentId", "==", student.uid)
      );
      const snap = await getDocs(q);
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch (err) {
      console.log(err);
      return [];
    }
  }
}

export default new ResultService();