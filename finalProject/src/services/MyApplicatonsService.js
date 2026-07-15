import { collection, getDocs, query, where } from "firebase/firestore";
import { auth, db } from "../Firebase";

 class MyApplicationsService{
 
 async getMyApplications(){
try{

  const student = auth.currentUser;

        if (!student) {
            return [];
        }
            

        const q = query(
            collection(db, "applications"),
            where("studentId", "==", student.uid)
        );

        const snap = await getDocs(q);
        let data = snap.docs.map((doc) => {
            return {
                id: doc.id,
                ...doc.data()
            };
        });

        return data;
}

catch(err){
    console.log(err);
     return [];
}
}
 }
  export default new  MyApplicationsService