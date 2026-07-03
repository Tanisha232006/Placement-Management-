import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth"
import { toast } from "react-toastify";
import { auth, db } from "../Firebase";

import { getDoc, doc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const dbPath = "users"
class UserServices {
//Login
    async login(email, password) 
    {
        try {
            let userCreed = await signInWithEmailAndPassword(auth, email, password)
            const uid = userCreed.user.uid
            let userDoc = await getDoc(doc(db, dbPath, uid))
            let userData = userDoc.data()


            // To match the user is admin or normal user (Like Comapany or Student )

            if (userData.userType == 1) {
                return 1
                
            }
            else if(userData.userType == 2) {
                return 2
            }
            else{
                return 3
            }

        }
        catch (err) {
            console.log(err);
            toast.error(err)


        }
    }
    async GoogleLogin(){
        const GoogleProvider = new GoogleAuthProvider();
       
        let userDoc = await signInWithPopup(auth, GoogleProvider)
        const uid = userDoc.user.uid

        let data ={
            name : userDoc.user.displayName,
            email: userDoc.user.email,
            status: true,
            userType: 2
        }
        await setDoc(doc(db, dbPath, uid), data)
    }

}
export default new UserServices