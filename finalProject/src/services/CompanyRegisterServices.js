import { doc, setDoc } from "firebase/firestore";
import { CompanyRegister_Model } from "../model/CompanyRegister_Model";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../Firebase";
import AuthServices from "./AuthServices";

const dbPath = "users";

class CompanyRegisterServices {
  async Add(data) {
    try {
      let userCredential = await createUserWithEmailAndPassword(auth, data.email, data.companyPassword);
      let uid = userCredential.user.uid;
      let obj = new CompanyRegister_Model();
      obj.CompanyName = data.companyName;
      obj.OwnerName = data.ownerName;
      obj.email = data.email;
      obj.Address = data.address;

      let newData = { ...obj };
      await setDoc(doc(db, dbPath, uid), newData);
      AuthServices.setData(newData, uid);
      return { ok: true };
    } catch (err) {
      console.log(err);
      const message =
        err?.code === "auth/email-already-in-use"
          ? "This email is already registered."
          : err?.code === "auth/weak-password"
          ? "Password must be at least 6 characters."
          : err?.message || "Failed to register.";
      return { ok: false, message };
    }
  }
}
export default new CompanyRegisterServices();