import { addDoc, collection,deleteDoc,doc,getDocs, query, updateDoc, where } from "firebase/firestore"

import { auth, db } from "../Firebase";

class ResultService{
async AddResult(data){
try{
await addDoc(collection(db,"results"),data)
return 1;
}

catch(err){
console.log(err)

}
}
async getCompanyResults(){
    try{
  const company=auth.currentUser;

  if(!company){
    return [];
  }

const q=query(collection(db,"results"),
where ("companyId","==",company.uid));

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
        return []
    }
}
async deleteResult(id){
    try{

        await deleteDoc(doc(db,"results",id))
        return 1
    }
    catch(err){
        console.log(err)
        return[]
    }
}
async editResult(id,data){
    try{
   await updateDoc(doc(db,"results",id),data)
   return 1
    }
    catch(err){
        console.log(err)
        return 0
    }
}
async getMyResults(){
    try{
const student=auth.currentUser;
if(!student){
    return[];
}

const q=query(collection(db,"results"),where( "studentId","==",student.uid))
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
        console.log(err)
        return 0
    }
}
}
export default new ResultService