import { addDoc, collection } from "firebase/firestore";
import { ContactModel } from "../model/ContactModel";
import { db } from "../firebase";


export default class ContactServices{

    async Send(data){
        try{
            let obj= new ContactModel();
            obj.OrganizationName = data.OrganizationName;
            obj.Domain = data.Domain;
            obj.Subject = data.Subject;
            obj.Message = data.Message;

            let newData={...obj}
            await addDoc(collection(db, "Complaints"), newData)
            return 1

        }
        catch(err){
            console.log(err);
            return 0
            

        }
    }

}