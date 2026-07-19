import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "../Firebase";
import StudentProfileModel from "../model/StudentProfileModel";

class StudentProfileService{
async saveProfile(data){
    try{

     let student=auth.currentUser;   
     if(!student){
        return 0;
     }
let obj=new StudentProfileModel()
obj.phone=data.phoneNumber;
obj.gender=data.gender;
obj.dob=data.dob;
obj.address=data.address;
obj.college=data.college;
obj.university=data.university;
obj.course=data.course;
obj.branch=data.branch;
obj.semester=data.semester;
obj.cgpa=data.cgpa;
obj.skills=data.skills;
obj.projectName=data.projectName;
obj.technologies=data.technologies;
obj.projectDescription=data.projectDes;
obj.github=data.github;
obj.linkedin=data.linkedin;
obj.about=data.about;
obj.photo=data.photo;

let newData={...obj}
await setDoc(doc(db,"studentProfile",student.uid),newData )
return 1;
    }
    catch(err){
        console.log(err)
        return 0;
    }
}
async getProfile() {
    try {

        const student = auth.currentUser;

        if (!student) {
            return 0;
        }

        const docRef = doc(db, "studentProfile", student.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return docSnap.data();
        }

        return null;

    } catch (err) {
        console.log(err);
        return 0;
    }
}
}
export default new StudentProfileService