
class OpenAPI{
    constructor(server,firebase){
        const app = server
        const admin = firebase

        app.post('/getUid',(request,response) => {
            //console.log(request)
            // console.log(request.body)
            return firebase.auth().getUser(request.body.uid)
            .then(user => {
                return response.send(user.toJSON())
            }).catch(err => {
                // console.log(err)
                return response.status(200).send(err)
            })
            
        });

    }

}

module.exports = OpenAPI