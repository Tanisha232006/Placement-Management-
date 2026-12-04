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

import { db, waitForAuth } from "../Firebase";
import { ContactModel } from "../model/ContactModel";

export default class ContactServices {
  async Send(data) {
    try {
      const user = await waitForAuth();
      const counterRef = doc(db, "Counters", "ComplaintCounter");

      const complaintId = await runTransaction(db, async (transaction) => {
        const counterDoc = await transaction.get(counterRef);
        let current;

        if (!counterDoc.exists()) {
          current = 1;
          transaction.set(counterRef, { current: current });
        } else {
          current = counterDoc.data().current + 1;
          transaction.update(counterRef, { current: current });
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
        CompanyId: user?.uid || "",
        AdminReply: "",
        RepliedAt: null,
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

  async GetMyComplaints() {
    try {
      const user = await waitForAuth();
      if (!user) return [];
      const q = query(
        collection(db, "Complaints"),
        where("CompanyId", "==", user.uid)
      );
      const snap = await getDocs(q);
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      return list.sort((a, b) => (b.CreatedAt?.seconds || 0) - (a.CreatedAt?.seconds || 0));
    } catch (err) {
      console.log(err);
      return [];
    }
  }

  async SendReply(id, replyText) {
    try {
      await updateDoc(doc(db, "Complaints", id), {
        AdminReply: replyText,
        RepliedAt: new Date(),
        Status: "Resolved",
      });
      return true;
    } catch (err) {
      console.log(err);
      return false;
    }
  }

  async SendPublicContact(data) {
    try {
      await addDoc(collection(db, "PublicContacts"), {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        subject: data.subject,
        message: data.message,
        createdAt: new Date(),
      });
      return true;
    } catch (err) {
      console.log(err);
      return false;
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