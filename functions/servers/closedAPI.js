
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
                    return response.status(404).send({
                        code : 'no-user',
                        message : 'no data found for the user'
                    })
                
                const role = res.data().role
                return admin.firestore().collection('SERVICES').doc(role).get()
            }).then(res => {
                if(!res.exists)
                    response.status(404).send({
                        code : 'no-role',
                        message : 'no data found for the role'
                    })
                else{ 
                    //console.log(res.data())
                    response.status(200).send(res.data())
                }
                return res
            }).catch(err => {
                response.status(500).send(err)
            })
        })
    }

}

module.exports = closedAPI