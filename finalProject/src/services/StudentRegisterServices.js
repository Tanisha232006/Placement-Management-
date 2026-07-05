import { addDoc, collection } from "firebase/firestore";
import { StudentRegister_Model } from "../model/StudentRegister_Model";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../Firebase";
 const dbPath="users"

class StudentRegisterServices{
  async Add(data){
try{
   const userCredential=await createUserWithEmailAndPassword(auth,data.email,data.password);
   const uid=userCredential.user.uid
 let obj = new StudentRegister_Model()
        obj.uid=uid;
         obj.FullName = data.fullName;
         obj.email = data.email;
         obj.Password=data.password;
         obj.ConfirmPassword=data.confirmPassword;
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
export default new StudentRegisterServices