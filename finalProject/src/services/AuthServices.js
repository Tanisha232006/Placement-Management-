import { signOut } from "firebase/auth";
import { auth } from "../Firebase";
import { getAuth, sendPasswordResetEmail } from "firebase/auth";
class AuthServices {
  setData(data, uid) {
    if (data?.FullName) {
      localStorage.setItem("FullName", data.FullName);
    } else {
      localStorage.removeItem("FullName");
    }

    if (data?.CompanyName) {
      localStorage.setItem("CompanyName", data.CompanyName);
    } else {
      localStorage.removeItem("CompanyName");
    }

    localStorage.setItem("uid", uid || "");
    localStorage.setItem("email", data?.email || "");
    localStorage.setItem("UserType", String(data?.UserType ?? ""));
    localStorage.setItem("isLogin", "true");
  }

  getUid() {
    return localStorage.getItem("uid") || auth.currentUser?.uid || "";
  }

  getEmail() {
    return localStorage.getItem("email") || "";
  }

  getUserType() {
    return localStorage.getItem("UserType");
  }

  getIsLogin() {
    return localStorage.getItem("isLogin") === "true";
  }

  getName() {
    return localStorage.getItem("FullName") || localStorage.getItem("CompanyName") || "User";
  }

  getCompanyName() {
    return localStorage.getItem("CompanyName") || "";
  }

  async clear() {
    localStorage.clear();
    try {
      await signOut(auth);
    } catch (err) {
      console.log(err);
    }
  }
  async forgotPassword(email) {
    const auth = getAuth();

    await sendPasswordResetEmail(auth, email.trim());

    return 1;
}
}

export default new AuthServices();