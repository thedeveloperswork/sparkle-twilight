
class closedAPI{
    constructor(server,firebase){
        const app = server
        const admin = firebase

        app.post('/getServices',(request,response) => {
            const uid = request.body.uid
            console.log(request.body)
            admin.firestore().collection('USERS').doc(uid).get()
            .then(res => {
                //console.log(res)
                if(!res.exists)
                    return response.status(200).send({
                        code : 'no-user',
                        message : 'no data found for the user'
                    })
                const role = res.data().role
                if(!role){
                    return response.status(200).send({
                        code : 'no-role',
                        message : 'no data found for the role'
                    })
                }
                return admin.firestore().collection('SERVICES').doc(role).get()
            }).then(res => {
                if(!res.exists)
                    return response.status(200).send({
                        code : 'no-role',
                        message : 'no data found for the role'
                    })
                //console.log(res.data())
                return response.status(200).send(res.data())
            }).catch(err => {
                console.log(err)
                response.status(200).send(err)
            })
        });

        app.post('/getItems',(request,response)=>{
            //console.log(request)
            const uid = request.body.uid
            const token = request.body.token
            return admin.auth().verifyIdToken(token)
            .then(res => {
                // console.log(res.user_id,request.body.uid)
                if(res.user_id !== uid)
                    return response.status(404).send({
                        code : "auth/wrong-password",
                        message : "The password is invalid or the user does not have a password."
                    })
                return firebase.firestore().collection('CATALOGUE_ITEMS').get()
            }).then(res => {
                const result = res.docs.map(doc => {
                    return doc.data()
                });
                return response.send({
                    data : result
                })
            }).catch(err => {
                // console.log(err)
                return response.status(500).send(err)
            })
            
        });
    }

}

module.exports = closedAPI