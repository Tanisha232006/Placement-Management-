import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, query, where } from "firebase/firestore";
import { ResumeModel } from "../model/ResumeModel";
import { db, waitForAuth } from "../Firebase";

class ResumeServices {
  async Add(data) {
    try {
      const user = await waitForAuth();
      let obj = new ResumeModel();
      obj.FullName = data.fullName;
      obj.Email = data.email;
      obj.Phone_Number = data.phoneNumber;
      obj.Address = data.address;
      obj.Linkedin_Profile = data.linkedinprofile;
      obj.Github_Profile = data.githubprofile;
      obj.Career_Objective = data.careerObjective;
      obj.Education = data.education;
      obj.Degree = data.degree;
      obj.College_Name = data.collegeName;
      obj.University_Name = data.uniName;
      obj.Passing_Year = data.passingYear;
      obj.CGPA = data.cgpa;
      obj.Skills = data.skills;
      obj.Project_Title = data.projectTitle;
      obj.Project_Description = data.projectDescription;
      obj.Project_Technologies = data.projectTechnologies;
      obj.Experience = data.experience;
      obj.Certifications = data.certifications;
      obj.Achievements = data.achievements;
      obj.Languages = data.languages;
      obj.Hobbies = data.hobbies;

      let newData = {
        ...obj,
        uid: user?.uid || "",
        createdAt: new Date(),
      };
      const docRef = await addDoc(collection(db, "Resumes"), newData);
      return docRef.id;
    } catch (err) {
      console.log(err);
      return null;
    }
  }

  async getById(id) {
    try {
      let resDocs = await getDoc(doc(db, "Resumes", id));
      return resDocs.data();
    } catch (err) {
      console.log(err);
      return null;
    }
  }

  async SaveResume(user, resumeUrl, fileName) {
    try {
      await addDoc(collection(db, "ResumeUpload"), {
        uid: user.uid,
        email: user.email,
        fileName: fileName,
        resumeUrl: resumeUrl,
        uploadedAt: new Date(),
      });
      return 1;
    } catch (err) {
      console.log(err);
      return 0;
    }
  }

  async getMyUploadedResumes() {
    try {
      const user = await waitForAuth();
      if (!user) return [];
      const q = query(collection(db, "ResumeUpload"), where("uid", "==", user.uid));
      const snap = await getDocs(q);
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch (err) {
      console.log(err);
      return [];
    }
  }

  async deleteUploadedResume(id) {
    try {
      await deleteDoc(doc(db, "ResumeUpload", id));
      return 1;
    } catch (err) {
      console.log(err);
      return 0;
    }
  }

  async getMyCreatedResumes() {
    try {
      const user = await waitForAuth();
      if (!user) return [];
      const q = query(collection(db, "Resumes"), where("uid", "==", user.uid));
      const snap = await getDocs(q);
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch (err) {
      console.log(err);
      return [];
    }
  }

  async deleteCreatedResume(id) {
    try {
      await deleteDoc(doc(db, "Resumes", id));
      return 1;
    } catch (err) {
      console.log(err);
      return 0;
    }
  }
}

export default new ResumeServices();
