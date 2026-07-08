import { addDoc, collection } from "firebase/firestore";
import { ResumeModel } from "../model/ResumeModel"
import { db } from "../Firebase";

class ResumeServices{
   async Add(data){
try{
let obj=new ResumeModel()
obj.FullName=data.fullName;
obj.Email=data.email;
obj.Phone_Number=data.phoneNumber;
obj.Address=data.address;
obj.Linkedin_Profile=data.linkedinprofile;
obj.Github_Profile=data.githubprofile;
obj.Career_Objective=data.careerObjective;
obj.Education=data.education;
obj.Degree=data.degree;
obj.College_Name=data.collegeName;
obj.University_Name=data.uniName;
obj.Passing_Year=data.passingYear;
obj.CGPA=data.cgpa;
obj.Skills=data.skills;
obj.Project_Title=data.projectTitle;
obj.Project_Description=data.projectDescription;
obj.Project_Technologies=data.projectTechnologies;
obj.Experience=data.experience;
obj.Certifications=data.certifications;
obj.Achievements=data.achievements;
obj.Languages=data.languages;
obj.Hobbies=data.hobbies;


let newData={...obj}
await addDoc(collection(db,"Resumes"),newData)

return 1;


}
catch(err){
console.log(err)
}


}
}
export default new ResumeServices