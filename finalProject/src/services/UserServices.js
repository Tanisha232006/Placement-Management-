import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth"
import { toast } from "react-toastify";
import { auth, db } from "../Firebase";
import { getDoc, doc, query, collection, getDocs,where } from "firebase/firestore";

import { useNavigate } from "react-router-dom";
import AuthServices from "./AuthServices";


class UserServices {
//Login
    async login(email, password) 
    {
        try {
            let userCreed = await signInWithEmailAndPassword(auth, email, password)

const uid= userCreed.user.uid;

 let userDoc = await getDoc(doc(db, "users", uid))
            let userData = userDoc.data()
 AuthServices.setData(userData, uid)
 
 if(userData.UserType==1){
    
    return 1
 }
 else if(userData.UserType==2){
    return 2
 }
 else if(userData.UserType==3){
    return 3

 }
 else{
    return 0
 }
           
// const q=query(collection(db,"users"),where("uid","==",uid));
// const snapshot=await getDocs(q);
// console.log(snapshot)    
// if(!snapshot.empty){
//     const userData=snapshot.docs[0].data();

//     return userData.UserType;
// }
            
} 
        catch (err) {
            console.log(err);
           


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