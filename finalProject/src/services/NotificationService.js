import {
    addDoc,
    collection,
    doc,
    getDocs,
    orderBy,
    query,
    updateDoc,
    where
} from "firebase/firestore";

import { auth, db } from "../Firebase";
import NotificationModel from "../model/NotificationModel";

class NotificationService {

    async AddNotification(data) {

        try {

            let obj = new NotificationModel();

            obj.studentId = data.studentId;
            obj.title = data.title;
            obj.message = data.message;
            obj.type = data.type;
            obj.createdAt = new Date();
            obj.isRead = false;

            await addDoc(collection(db, "notifications"), {
                ...obj
            });

            return 1;

        }

        catch (err) {

            console.log(err);
            return 0;

        }

    }

    async GetNotifications() {

        try {

            const student = auth.currentUser;

           const q = query(
    collection(db, "notifications"),
    where("studentId", "==", student.uid)
   
);

            const snap = await getDocs(q);

            return snap.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));

        }

        catch (err) {

            console.log(err);
            return [];

        }

    }
async getUnreadNotificationCount() {

    try {

        const student = auth.currentUser;

        if (!student) {
            return 0;
        }

        const q = query(
            collection(db, "notifications"),
            where("studentId", "==", student.uid),
            where("isRead", "==", false)
        );

        const snap = await getDocs(q);

        return snap.size;

    } catch (err) {

        console.log(err);
        return 0;

    }

}
async markAllAsRead() {

    try {

        const student = auth.currentUser;

        if (!student) {
            return 0;
        }

        const q = query(
            collection(db, "notifications"),
            where("studentId", "==", student.uid),
            where("isRead", "==", false)
        );

        const snap = await getDocs(q);

        for (const notification of snap.docs) {

            await updateDoc(
                doc(db, "notifications", notification.id),
                {
                    isRead: true
                }
            );

        }

        return 1;

    } catch (err) {

        console.log(err);
        return 0;

    }

}
}

export default new NotificationService();