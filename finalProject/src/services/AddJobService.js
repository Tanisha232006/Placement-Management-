import { Job_Model } from "../model/Job_Model";
import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, query, updateDoc, where } from "firebase/firestore";
import { db, waitForAuth } from "../Firebase";

const dbPath = "jobs";

class AddJobService {
  async AddJob(data) {
    try {
      let obj = new Job_Model();
      obj.title = data.title || "";
      obj.type = data.type || "";
      obj.location = data.location || "";
      obj.requirement = data.requirement || "";
      obj.experience = data.experience || "";
      obj.description = data.description || "";
      obj.deadline = data.deadline || "";
      obj.salary = data.salary || "";
      obj.Image = data.image || "/images/job_logo_1.jpg";
      obj.category = data.category || "";
      obj.companyId = data.companyId || "";
      obj.companyName = data.companyName || "";

      let newData = { ...obj };
      await addDoc(collection(db, dbPath), newData);
      return 1;
    } catch (err) {
      console.log(err);
      return 0;
    }
  }

  async Show() {
    try {
      let JobDocs = await getDocs(collection(db, dbPath));
      return JobDocs.docs.map((el) => ({ id: el.id, ...el.data() }));
    } catch (err) {
      console.log(err);
      return [];
    }
  }

  async getById(id) {
    try {
      const snap = await getDoc(doc(db, dbPath, id));
      if (snap.exists()) {
        return { id: snap.id, ...snap.data() };
      }
      return null;
    } catch (err) {
      console.log(err);
      return null;
    }
  }

  async getByCompany() {
    try {
      const user = await waitForAuth();
      if (!user) return [];
      const q = query(collection(db, dbPath), where("companyId", "==", user.uid));
      const snap = await getDocs(q);
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch (err) {
      console.log(err);
      return [];
    }
  }

  async updateJob(id, data) {
    try {
      await updateDoc(doc(db, dbPath, id), data);
      return 1;
    } catch (err) {
      console.log(err);
      return 0;
    }
  }

  async deleteJob(id) {
    try {
      await deleteDoc(doc(db, dbPath, id));
      return 1;
    } catch (err) {
      console.log(err);
      return 0;
    }
  }
}

export default new AddJobService();