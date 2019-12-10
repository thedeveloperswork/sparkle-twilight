
class OpenAPI{
    constructor(server,firebase){
        const app = server
        const admin = firebase

        app.post('/getUid',(request,response) => {
            console.log('/getUid')
            //console.log(request)
            // console.log(request.body)
            return firebase.auth().getUser(request.body.uid)
            .then(user => {
                // console.log(user.toJSON().uid)
                return admin.firestore().collection('USERS').doc(user.toJSON().uid).get()
            })
            .then(user => {
                return response.status(200).send(user.data())
            }).catch(err => {
                // console.log(err)
                return response.status(200).send(err)
            })
            
        });

    }

}

module.exports = OpenAPI