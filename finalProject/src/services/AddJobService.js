// import { data } from "react-router-dom";
import { Job_Model } from "../model/Job_Model";
import { addDoc, collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

const  dbPath = "jobs"
 class AddJobService{
    async AddJob(data){

        try {
            let obj = new Job_Model()
            obj.title = data.title;
            // obj.mail = data.Email;
            obj.type = data.type;
            obj.location = data.location;
            obj.requirement = data.requirement;
            obj.experience = data.experience;
            obj.description = data.description
            obj.deadline = data.deadline;
           obj.Image=data.image;
           obj.category=data.category;
           obj.companyId=data.companyId;
            
        let newData = {...obj}
        // console.log(newData);
        
        await addDoc(collection(db, dbPath), newData)
        return 1
    }
     catch (err) {
            console.log(err);
            return 0
            
            
        }

    }
     async Show() {
          try {
    
             let JobDocs = await getDocs(collection(db, dbPath))
             let JobData = JobDocs.docs.map((el) => {
                return { id: el.id, ...el.data() }
    
             })
    
             
             
             return JobData
    
    
          }
          catch (err) {
             console.log(err);
    
    
          }
       }
    
}

export default new AddJobService