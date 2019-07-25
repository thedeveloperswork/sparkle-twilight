
class privilegedAPI{
    constructor(server,firebase){
        const app = server
        const admin = firebase

        app.post('/createItem',(request,response)=>{
            //console.log(request)
            const token = request.baseUrl.toString().split('/')[2]
            return admin.auth().verifyIdToken(token)
            .then(res => {
                // console.log(res.user_id,request.body.uid)
                if(res.user_id !== request.body.uid)
                    return response.status(404).send({
                        code : "auth/wrong-password",
                        message : "The password is invalid or the user does not have a password."
                    })
                return firebase.firestore().collection('CATALOGUE_ITEMS').doc().set({
                    name : request.body.name,
                    price : request.body.price,
                    parent : request.body.parent,
                    description : request.body.description
                })
            }).then(res => {
                // console.log(res)
                return response.send({
                    data : "NEW ITEM CREATED"
                })
            }).catch(err => {
                console.log(err)
                return response.status(500).send(err)
            })
        });
        app.post('/updateItem',(request,response)=>{
            //console.log(request)
            const token = request.baseUrl.toString().split('/')[2]
            return admin.auth().verifyIdToken(token)
            .then(res => {
                // console.log(res.user_id,request.body.uid)
                if(res.user_id !== request.body.uid)
                    return response.status(404).send({
                        code : "auth/wrong-password",
                        message : "The password is invalid or the user does not have a password."
                    })
                return firebase.firestore().collection('CATALOGUE_ITEMS').doc(request.body.id).set({
                    name : request.body.name,
                    price : request.body.price,
                    parent : request.body.parent,
                    description : request.body.description
                },{merge:true})
            }).then(res => {
                // console.log(res)
                return response.send({
                    data : "ITEM UPDATED"
                })
            }).catch(err => {
                console.log(err)
                return response.status(500).send(err)
            })
        });

        app.post('/removeItem',(request,response)=>{
            //console.log(request)
            const token = request.baseUrl.toString().split('/')[2]
            return admin.auth().verifyIdToken(token)
            .then(res => {
                // console.log(res.user_id,request.body.uid)
                if(res.user_id !== request.body.uid)
                    return response.status(404).send({
                        code : "auth/wrong-password",
                        message : "The password is invalid or the user does not have a password."
                    })
                return firebase.firestore().collection('CATALOGUE_ITEMS').doc(request.body.id).delete()
            }).then(res => {
                // console.log(res)
                return response.send({
                    data : "ITEM DELETED"
                })
            }).catch(err => {
                console.log(err)
                return response.status(500).send(err)
            })
        });

        app.post('/assignRole',(request,response)=>{
            //console.log(request)
            const token = request.baseUrl.toString().split('/')[2]
            return admin.auth().verifyIdToken(token)
            .then(res => {
                // console.log(res.user_id,request.body.uid)
                if(res.user_id !== request.body.uid)
                    return response.status(404).send({
                        code : "auth/wrong-password",
                        message : "The password is invalid or the user does not have a password."
                    })
                return firebase.firestore().collection('USERS').doc(request.body.username).set({
                    role : request.body.role
                },{merge:true})
            }).then(res => {
                // console.log(res)
                return response.send({
                    data : "ROLE UPDATED"
                })
            }).catch(err => {
                console.log(err)
                return response.status(500).send(err)
            })
        });

        app.post('/addUser',(response,request) => {
            //console.log(request)
            const token = request.baseUrl.toString().split('/')[2]
            return admin.auth().verifyIdToken(token)
            .then(res => {
                // console.log(res.user_id,request.body.uid)
                if(res.user_id !== request.body.uid)
                    return response.status(404).send({
                        code : "auth/wrong-password",
                        message : "The password is invalid or the user does not have a password."
                    })
                return firebase.firestore().collection('USERS').doc(request.body.username).set({
                    role : "",
                    uid : request.body.username,
                    email : request.body.email,
                    displayName : request.body.name,
                    phoneNumber : request.body.mobile
                },{merge:true})
            }).then(res => {
                // console.log(res)
                return response.send({
                    data : "NEW USER CREATED"
                })
            }).catch(err => {
                console.log(err)
                return response.status(500).send(err)
            })
        });

    }
}

module.exports = privilegedAPI