import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { auth, db } from "../Firebase";
import { getDoc, doc, setDoc, collection, getDocs, updateDoc } from "firebase/firestore";
import AuthServices from "./AuthServices";

const dbPath = "users";

class UserServices {
  async login(email, password) {
    try {
      const userCreed = await signInWithEmailAndPassword(auth, email, password);
      const uid = userCreed.user.uid;

      const userDoc = await getDoc(doc(db, dbPath, uid));
      if (!userDoc.exists()) {
        await signOut(auth);
        return { ok: false, userType: 0, message: "User profile record not found." };
      }

      const userData = userDoc.data();
      if (userData.Status === false) {
        await signOut(auth);
        return { ok: false, userType: -1, message: "Your account has been blocked by Admin." };
      }

      AuthServices.setData(userData, uid);
      return { ok: true, userType: Number(userData.UserType) };
    } catch (err) {
      console.log(err);
      const msg =
        err?.code === "auth/invalid-credential" || err?.code === "auth/wrong-password"
          ? "Invalid email or password."
          : err?.code === "auth/user-not-found"
          ? "No account found with this email."
          : err?.message || "Failed to login.";
      return { ok: false, userType: 0, message: msg };
    }
  }

  async GoogleLogin() {
    try {
      const GoogleProvider = new GoogleAuthProvider();
      const userCred = await signInWithPopup(auth, GoogleProvider);
      const uid = userCred.user.uid;

      const existingDoc = await getDoc(doc(db, dbPath, uid));
      let userData;

      if (existingDoc.exists()) {
        userData = existingDoc.data();
        if (userData.Status === false) {
          await signOut(auth);
          return { ok: false, userType: -1, message: "Your account has been blocked by Admin." };
        }
      } else {
        userData = {
          FullName: userCred.user.displayName || "Student",
          email: userCred.user.email || "",
          Status: true,
          UserType: 3,
          CreatedAt: new Date(),
        };
        await setDoc(doc(db, dbPath, uid), userData);
      }

      AuthServices.setData(userData, uid);
      return { ok: true, userType: Number(userData.UserType) };
    } catch (err) {
      console.log(err);
      return { ok: false, userType: 0, message: err?.message || "Google sign-in failed." };
    }
  }

  async getAllUsers() {
    try {
      const snap = await getDocs(collection(db, dbPath));
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch (err) {
      console.log(err);
      return [];
    }
  }

  async toggleUserStatus(uid, newStatus) {
    try {
      await updateDoc(doc(db, dbPath, uid), { Status: newStatus });
      return 1;
    } catch (err) {
      console.log(err);
      return 0;
    }
  }
}

export default new UserServices();