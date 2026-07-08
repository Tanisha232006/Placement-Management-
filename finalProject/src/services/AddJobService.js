import { data } from "react-router-dom";
import { Job_Model } from "../model/Job_Model";
import { addDoc, collection } from "firebase/firestore";

const  dbPath = "jobs"
export class AddJobService{
    async AddJob(data){

        try {
            let obj = new Job_Model();
            obj.title = data.title;
            obj.mail = data.Email;
            obj.type = data.Type;
            obj.location = data.location;
            obj.require = data.Requiurement;
            obj.experience = data.experience;
            obj.description = data.description
            obj.deadline = data.deadline;
            obj.compName = data.CompName;
            obj.compDes = data.CompDescription;
            obj.Web = data.Website;
            obj.tagline = data.Tagline;
            obj.Facebook = data.Facebook;
            obj.Twitter = data.Twitter;
            obj.Linkdin = data.Linkdin;
            
        let newData = {...obj}
        await addDoc(collection(db, dbPath), data)
        return 1
    } catch (err) {
            console.log(err);
            return 0
            
            
        }

    }
    
}