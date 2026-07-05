import { addDoc, collection } from "firebase/firestore";
import { CompanyRegister_Model } from "../model/CompanyRegister_Model";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../Firebase";
const dbPath="users"
class CompanyRegisterServices{
  async Add(data){
try{

 const userCredential = await createUserWithEmailAndPassword( auth, data.email,  data.companyPassword );
     
    const uid = userCredential.user.uid;
 let obj = new CompanyRegister_Model()
 obj.uid=uid;
         obj.CompanyName = data.companyName;
         obj.OwnerName = data.ownerName;
         obj.email=data.email;
         obj.Address=data.address;
         obj.Password=data.companyPassword;
         obj.ConfirmPassword=data.confirmPass;
               obj.userType = 2;
         let newData = { ...obj }
         await addDoc(collection(db, dbPath), newData)
         return 1
         
        


}
catch(err)
{
    console.log(err);
    
}

    }
}
export default new CompanyRegisterServices