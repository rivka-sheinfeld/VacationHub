// import city from ''

import Apartment from "./models/Apartment.js"
import jwt, { decode } from 'jsonwebtoken'

export const ApartmentExists = (req, res, next) => {
    const {apartment } = req.body

    if (!apartment && req.method == 'PATCH' ||req.method == 'DELETE') {
        return next()
    }

    Apartment.findById(apartment)
        .then(apartment => {
            if (!apartment) {
                return res.status(404).send({ error: `apartment not found!` })
            }
            next()
        })
        .catch(error => {
            return res.status(500).send({ error: error.message })
        })
}

export const checkAuth = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        // Authorization - הרשאה
        return res.status(401).send('Authorization failed!')
    }
    console.log(authHeader)
    const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : authHeader;
    
    if (!token) {
        return res.status(401).send('Authorization failed!')
    }
    jwt.verify(token,'HT2yg75FXgfvy', (error, decoded) => {
        if (error || !decoded) {
            return res.status(401).send('Authentication failed!');
        }
        next();
    });
}





// import jwt from "jsonwebtoken"
// import category from "./models/category.js"

// מידלוור כללי
// אין לו הגדרת ניתוב
// בהגדרת קריאת שרת שתרצה להשתמש בו - נשלח אליו
// export const checkEmail = (req, res, next) => {
//     const { email } = req.body
//     if (email && email.contains('@')) {
//         return next()
//     }
//     res.status(400).send({ error: 'invalid email!' })
// }

// export const categoryExists = (req, res, next) => { 

//     const { codeCategory } = req.body
     
//     if (!codeCategory && req.method == 'PATCH') {
//         return next()
//     }
   
//     category.findById(codeCategory)
//         .then(codeCategory => {
//             if (!codeCategory) {
//                 return res.status(404).send({ error: `catgory not found!` })
//             }
//             next()
//         })
//         .catch(error => {
//             res.status(500).send({ error: error.message })
//         })
// }

// בדיקה האם נשלח טוקן והאם הוא תקין ותקף
// פונקציה שבודקת האם אני מחוברת 
// export const checkAuth = (req, res, next) => {
//     if (!req.headers.authorization) {
//         // אין הרשאה
//         return res.status(401).send({ error: 'Authorization failed!' })
//     }
    
//     const token = req.headers.authorization.split(' ')[1]

//     if (!token) {
//         return res.status(401).send({ error: 'Authorization failed!' })
//     }

//     // decoded - פיענוח
//     jwt.verify(token,'HT2yg75FXgfvy', (error, decoded) => {
//         if (error || !decoded) {
//             // האימות נכשל
//             return res.status(401).send({ error: 'Authentication failed!' })
//         }
//         if (decoded) {
//             // האובייקט יכיל את הנתונים של המשתמש לפיהם נוצר הטוקן
//             // באם יהיה צורך נוכל לשמור אותם באובייקט הבקשה ואז להשתמש בפונקציות הבאות
//             next()
//         }
//     })
// }
