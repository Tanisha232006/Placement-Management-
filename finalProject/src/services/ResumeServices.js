import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDoc,
    getDocs,
    query,
    where
} from "firebase/firestore";

import { ResumeModel } from "../model/ResumeModel";
import { db, waitForAuth } from "../Firebase";

class ResumeServices {

    // Create Resume
    async Add(data) {
        try {
            const user = await waitForAuth();

            if (!user) return null;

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

            const newData = {
                ...obj,
                uid: user.uid,
                createdAt: new Date()
            };

            const docRef = await addDoc(
                collection(db, "Resumes"),
                newData
            );

            return docRef.id;

        } catch (err) {
            console.error(err);
            return null;
        }
    }

    // Get Created Resume By ID
    async getById(id) {
        try {
            const resDocs = await getDoc(
                doc(db, "Resumes", id)
            );

            return resDocs.exists() ? resDocs.data() : null;

        } catch (err) {
            console.error(err);
            return null;
        }
    }

    // Save Uploaded Resume
    async SaveResume(user, resumeUrl, fileName) {
        try {
            if (!user?.uid || !resumeUrl || !fileName) {
                return 0;
            }

            await addDoc(collection(db, "ResumeUpload"), {
                uid: user.uid,
                email: user.email || "",
                fileName: fileName,
                resumeUrl: resumeUrl,
                uploadedAt: new Date()
            });

            return 1;

        } catch (err) {
            console.error(err);
            return 0;
        }
    }

    // Get Uploaded Resumes
    async getMyUploadedResumes() {
        try {
            const user = await waitForAuth();

            if (!user) return [];

            const q = query(
                collection(db, "ResumeUpload"),
                where("uid", "==", user.uid)
            );

            const snap = await getDocs(q);

            return snap.docs.map((d) => ({
                id: d.id,
                ...d.data()
            }));

        } catch (err) {
            console.error(err);
            return [];
        }
    }

    // Delete Uploaded Resume
    async deleteUploadedResume(id) {
        try {
            const user = await waitForAuth();

            if (!user) return 0;

            const ref = doc(db, "ResumeUpload", id);
            const snapshot = await getDoc(ref);

            if (
                !snapshot.exists() ||
                snapshot.data().uid !== user.uid
            ) {
                return 0;
            }

            await deleteDoc(ref);

            return 1;

        } catch (err) {
            console.error(err);
            return 0;
        }
    }

    // Get Created Resumes
    async getMyCreatedResumes() {
        try {
            const user = await waitForAuth();

            if (!user) return [];

            const q = query(
                collection(db, "Resumes"),
                where("uid", "==", user.uid)
            );

            const snap = await getDocs(q);

            return snap.docs.map((d) => ({
                id: d.id,
                ...d.data()
            }));

        } catch (err) {
            console.error(err);
            return [];
        }
    }

    // Delete Created Resume
    async deleteCreatedResume(id) {
        try {
            const user = await waitForAuth();

            if (!user) return 0;

            const ref = doc(db, "Resumes", id);
            const snapshot = await getDoc(ref);

            if (
                !snapshot.exists() ||
                snapshot.data().uid !== user.uid
            ) {
                return 0;
            }

            await deleteDoc(ref);

            return 1;

        } catch (err) {
            console.error(err);
            return 0;
        }
    }
}

export default new ResumeServices();