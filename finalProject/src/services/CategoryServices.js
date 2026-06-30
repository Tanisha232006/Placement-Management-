import { addDoc, collection } from "firebase/firestore";
import { Category_Model } from "../model/Category_Model";
import { db } from "../firebase"


const dbPath="Categories"
class CategoryService{

async Add(data){
  
 try{
    let obj=new Category_Model()
 obj.CategoryName=data.name;
 obj.Description=data.description
  let newData = { ...obj }
 await addDoc(collection(db,dbPath), newData)
        return 1


 }

    catch (err) {
            console.log(err);
            return 0

        }

}

}
export default new CategoryService