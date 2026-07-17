import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  runTransaction,
  updateDoc,
  where,
} from "firebase/firestore";

import { db } from "../firebase";
import { ContactModel } from "../model/ContactModel";

export default class ContactServices {

  
  async Send(data) {

    try {

      const counterRef = doc(db, "Counters", "ComplaintCounter");

      const complaintId = await runTransaction(db, async (transaction) => {

        const counterDoc = await transaction.get(counterRef);

        let current = 0;

        if (!counterDoc.exists()) {

          current = 1;

          transaction.set(counterRef, {
            current: current,
          });

        } else {

          current = counterDoc.data().current + 1;

          transaction.update(counterRef, {
            current: current,
          });

        }

        return `CMP${String(current).padStart(4, "0")}`;

      });

      const obj = new ContactModel();

      obj.ComplaintId = complaintId;
      obj.OrganizationName = data.OrganizationName;
      obj.Domain = data.Domain;
      obj.Subject = data.Subject;
      obj.Message = data.Message;
      obj.Status = "Pending";
      obj.CreatedAt = new Date();

      await addDoc(collection(db, "Complaints"), {
        ...obj,
      });

      return {
        success: true,
        complaintId: complaintId,
      };

    } catch (err) {

      console.log(err);

      return {
        success: false,
        complaintId: null,
      };

    }

  }


  async GetAllComplaints() {

    try {

      const q = query(
        collection(db, "Complaints"),
        orderBy("CreatedAt", "desc")
      );

      const snapshot = await getDocs(q);

      let complaints = [];

      snapshot.forEach((document) => {

        complaints.push({
          id: document.id,
          ...document.data(),
        });

      });

      return {
        success: true,
        data: complaints,
      };

    } catch (err) {

      console.log(err);

      return {
        success: false,
        data: [],
      };

    }

  }


  async GetComplaint(id) {

    try {

      const document = await getDoc(doc(db, "Complaints", id));

      if (document.exists()) {

        return {
          success: true,
          data: {
            id: document.id,
            ...document.data(),
          },
        };

      }

      return {
        success: false,
        data: null,
      };

    } catch (err) {

      console.log(err);

      return {
        success: false,
        data: null,
      };

    }

  }


  async UpdateStatus(id, status) {

    try {

      await updateDoc(doc(db, "Complaints", id), {
        Status: status,
      });

      return true;

    } catch (err) {

      console.log(err);

      return false;

    }

  }



  async DeleteComplaint(id) {

    try {

      await deleteDoc(doc(db, "Complaints", id));

      return true;

    } catch (err) {

      console.log(err);

      return false;

    }

  }


  async SearchComplaint(complaintId) {

    try {

      const q = query(
        collection(db, "Complaints"),
        where("ComplaintId", "==", complaintId)
      );

      const snapshot = await getDocs(q);

      let complaints = [];

      snapshot.forEach((document) => {

        complaints.push({
          id: document.id,
          ...document.data(),
        });

      });

      return {
        success: true,
        data: complaints,
      };

    } catch (err) {

      console.log(err);

      return {
        success: false,
        data: [],
      };

    }

  }

}