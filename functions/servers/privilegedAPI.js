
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
                    parent : request.body.parent
                })
            }).then(res => {
                console.log(res)
                return response.send({
                    data : "NEW ITEM CREATED"
                })
            }).catch(err => {
                console.log(err)
                return response.send({
                    got : err
                })
            })
            
        });

        app.post('/getItem',(request,response)=>{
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
                return firebase.firestore().collection('CATALOGUE_ITEMS').get().docs.map(doc => { return doc.data()})
            }).then(res => {
                console.log(res)
                return response.send({
                    data : "ITEMS FOUND"
                })
            }).catch(err => {
                console.log(err)
                return response.send({
                    got : err
                })
            })
            
        });

        app.post('/assignRole',(request,response)=>{
            console.log(request)
            const token = request.baseUrl.toString().split('/')[2]
            return response.send({
                got : token
            })
        });

    }
}

module.exports = privilegedAPI