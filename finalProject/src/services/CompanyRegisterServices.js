import { addDoc, collection, doc, setDoc } from "firebase/firestore";
import { CompanyRegister_Model } from "../model/CompanyRegister_Model";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../Firebase";
import AuthServices from "./AuthServices";
const dbPath = "users"
class CompanyRegisterServices {
    async Add(data) {
        try {

        let userCredential = await createUserWithEmailAndPassword(auth, data.email, data.companyPassword);

        let uid = userCredential.user.uid;
            let obj = new CompanyRegister_Model()
            //  obj.uid=uid;
            obj.CompanyName = data.companyName;
            obj.OwnerName = data.ownerName;
            obj.email = data.email;
            obj.Address = data.address;

            let newData = { ...obj }
            await setDoc(doc(db, dbPath, uid), newData)
            AuthServices.setData(newData, uid)
            return 1




        }
        catch (err) {
            console.log(err);

        }

    }
}
export default new CompanyRegisterServices