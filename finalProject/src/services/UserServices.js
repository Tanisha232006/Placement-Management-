import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth"
import { toast } from "react-toastify";
import { auth, db } from "../Firebase";
import { getDoc, doc, query, collection, getDocs,where } from "firebase/firestore";

import { useNavigate } from "react-router-dom";


class UserServices {
//Login
    async login(email, password) 
    {
        try {
            let userCreed = await signInWithEmailAndPassword(auth, email, password)
//             const q = query(
//     collection(db, "users"),
//     where("email", "==", email)
// );

// const snapshot = await getDocs(q);
// console.log(snapshot.empty);
// if (!snapshot.empty) {
//     const userData = snapshot.docs[0].data();

//     if (userData.userType ==3 ) {
//         return 3; 
//     }
//     else if (userData.userType == 2) {
//         return 2; 
//     }
//     else if (userData.userType == 1) {
//         return 1;
//     }
const uid= userCreed.user.uid;

// const q = query(
//     collection(db, "users"),
//     where("uid", "==", uid)
// );

// const snapshot = await getDocs(q);

// if (!snapshot.empty) {
//     const userData = snapshot.docs[0].data();
//     return userData.userType;
// }
const q=query(collection(db,"users"),where("uid","==",uid));
const snapshot=await getDocs(q);    
if(!snapshot.empty){
    const userData=snapshot.docs[0].data();
    return userData.userType;
}
            // const uid = userCreed.user.uid
            // let userDoc = await getDoc(doc(db, dbPath, uid))
            // let userData = userDoc.data()


           
            // if (userData.userType == 1) {
            //     return 1
                
            // }
            // else if(userData.userType == 2) {
            //     return 2
            // }
            // else{
            //     return 3
            // }
//check student
        //   let studentDoc=await getDoc(doc(db,"users",uid));
        //     if(studentDoc.exists()){
        //         return 3;
        //     }
        //     //check company
        //     let companyDoc=await getDoc(doc(db,"companies",uid));
        //     if(companyDoc.exists()){
        //         return 2;
        //     }
        //     //check admin
        //     let adminDoc=await getDoc(doc(db,"admin",uid));
        //     if(adminDoc.exists()){
        //         return 1;
        //     }
    //    const studentQuery=query(collection(db,"users"),where("uid","==",uid));
    //    const studentSnap=await getDocs(studentQuery);
    //    if(!studentSnap.empty){
    //     return 3;
    //    }
    //     const companyQuery=query(collection(db,"companies"),where("uid","==",uid));
    //    const companySnap=await getDocs(companyQuery);
    //    if(!companySnap.empty){
    //     return 2;
    //    }
    //     const adminQuery=query(collection(db,"admin"),where("uid","==",uid));
    //    const adminSnap=await getDocs(adminQuery);
    //    if(!adminSnap.empty){
    //     return 1;
    //    }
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