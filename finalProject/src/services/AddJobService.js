import { data } from "react-router-dom";
import { Job_Model } from "../model/Job_Model";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase";

const  dbPath = "jobs"
 class AddJobService{
    async AddJob(data){

        try {
            let obj = new Job_Model();
            obj.title = data.title;
            // obj.mail = data.Email;
            obj.type = data.Type;
            obj.location = data.location;
            obj.require = data.Requiurement;
            obj.experience = data.experience;
            obj.description = data.description
            obj.deadline = data.deadline;
           
            
        let newData = {...obj}
        console.log(newData);
        
        await addDoc(collection(db, dbPath), newData)
        return 1
    } catch (err) {
            console.log(err);
            return 0
            
            
        }

    }
    
}

export default new AddJobService