
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db, waitForAuth } from "../Firebase";
import CompanyProfileModel from "../model/CompanyProfileModel";

class CompanyProfileService {

  async saveProfile(data) {
    try {
      const company = await waitForAuth();

      if (!company) {
        return 0;
      }

      const obj = new CompanyProfileModel();

      obj.companyName = data.companyName || "";
      obj.ownerName = data.ownerName || "";
      obj.email = company.email || "";
      obj.phone = data.phone || "";
      obj.address = data.address || "";
      obj.website = data.website || "";
      obj.industry = data.industry || "";
      obj.companySize = data.companySize || "";
      obj.establishedYear = data.establishedYear || "";
      obj.linkedin = data.linkedin || "";
      obj.about = data.about || "";
      obj.logo = data.logo || "";

      await setDoc(
        doc(db, "companyProfile", company.uid),
        { ...obj },
        { merge: true }
      );

      return 1;

    } catch (err) {
      console.log("Error saving company profile:", err);
      return 0;
    }
  }

  async getProfile() {
    try {
      const company = await waitForAuth();

      if (!company) {
        return null;
      }

      // Fetch company registration details
      const userSnap = await getDoc(
        doc(db, "users", company.uid)
      );

      // Fetch additional company profile details
      const profileSnap = await getDoc(
        doc(db, "companyProfile", company.uid)
      );

      const userData = userSnap.exists()
        ? userSnap.data()
        : {};

      const profileData = profileSnap.exists()
        ? profileSnap.data()
        : {};

      return {
        ...new CompanyProfileModel(),

        companyName: userData.CompanyName || "",
        ownerName: userData.OwnerName || "",
        address: userData.Address || "",

        ...profileData,

        email: company.email || userData.email || "",
      };

    } catch (err) {
      console.log("Error fetching company profile:", err);
      return null;
    }
  }
}

export default new CompanyProfileService();
