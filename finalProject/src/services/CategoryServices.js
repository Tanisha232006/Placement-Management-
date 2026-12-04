import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, updateDoc } from "firebase/firestore";
import { Category_Model } from "../model/Category_Model";
import { db } from "../Firebase";


const dbPath = "Categories"
class CategoryService {

   async Add(data) {

      try {
         let obj = new Category_Model()
         obj.CategoryName = data.name;
         obj.Description = data.description
         obj.image = data.image || ""

         let newData = { ...obj }
         await addDoc(collection(db, dbPath), newData)
         return 1
      }

      catch (err) {
         console.log(err);
         return 0
      }

   }

   async All() {
      try {
         let CateDocs = await getDocs(collection(db, dbPath))
         let CateData = CateDocs.docs.map((el) => {
            return { id: el.id, ...el.data() }
         })
         return CateData
      }
      catch (err) {
         console.log(err);
         return []
      }
   }

   async toggleStatus(id, status) {
      try {
         await updateDoc(doc(db, dbPath, id), { status: status });
         return 1;
      } catch (err) {
         console.log(err);
         return 0;
      }
   }

   async deleteCategory(id) {
      try{
  await deleteDoc(doc(db, dbPath, id))
      return 1
      }
    catch(err)
    {
      console.log(err)
      return 0
    }
   }


   async single(id){
       try{
         let cateDocs=await getDoc(doc(db,dbPath,id))
         return cateDocs.data()


       }
       catch(err){
         console.log(err)
       }
   }
    async Update(data,id) {

        try {
            let obj = new Category_Model()
            obj.CategoryName = data.name
            obj.Description = data.description
            obj.image=data.image
           
            let newData = { ...obj }
            await updateDoc(doc(db, dbPath,id), newData)
            return 1

        } catch (err) {
            console.log(err);
            return 0

        }}

}
export default new CategoryService