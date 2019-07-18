const functions = require('firebase-functions');
const admin = require('firebase-admin')
const cors = require('cors')({origin:true})
const bodyParser = require('body-parser')
const express = require('express')

admin.initializeApp(functions.config().firebase)

// // Create and Deploy Your First Cloud Functions
// // https://firebase.google.com/docs/functions/write-firebase-functions
//
// exports.helloWorld = functions.https.onRequest((request, response) => {
//  response.send("Hello from Firebase!");
// });

const app = express()
app.use(express.json())
app.use(cors)
const closedAPI = express()
const priviegedAPI = express()

app.use('/v1',closedAPI)
app.use('/v1/:token',priviegedAPI)

new (require('./servers/closedAPI.js'))(closedAPI,admin)
new (require('./servers/privilegedAPI.js'))(priviegedAPI,admin)

exports.api = functions.https.onRequest(app)

exports.newUserListener = functions.firestore.document("USERS/{user}").onCreate((change,context) => {
    const raw = change.data()
    const data = {
        displaName: raw.Name,
        uid : raw.uid,
        email : raw.email,
        password : "Sasi@123"
    }
    return admin.auth().createUser(data)
    .then( user=> {
        console.log(user)
        return Promise.resolve(user)
    }).catch(err => {
        throw err
    })
    
});
