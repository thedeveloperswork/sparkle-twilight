class ReportsAPI{
    constructor(server,admin){
        const app = server
        const firebase = admin

        app.post('/userTransactions',(request,response) => {
            console.log('/userTransactions')
            //console.log(request)
            // customer,services,beatician,date range,
            if(!request.body.uid || !request.body.date)
                throw new Error('data/incorrect-parameters')
            // console.log(request.originalUrl)
            // fix the error here
            const token = request.originalUrl.toString().split('/').slice(-2)[0]
            // console.log(token)
            let ref = ""
            return admin.auth().verifyIdToken(token)
            .then(res => {
                // console.log(res.user_id,request.body.uid)
                if(res.user_id !== request.body.uid)
                    throw new Error('auth/wrong-password')
                ref = firebase.firestore().collection('TRANSACTIONS/'+request.body.uid+'/'+request.body.date.year).doc(request.body.date.month+'-'+request.body.date.date)
                return ref.listCollections()
            }).then(collections => {
                // console.log(collections)
                const docs = []
                collections.forEach(collection => {
                    docs.push(collection.get())
                });
                return Promise.all(docs)
            }).then(res => {
                // console.log(res)
                const docs = []
                for(let i in res){
                    // console.log(res[i])
                    res[i].docs.map(doc => {
                        return docs.push(doc.data())
                    })
                }
                // docs.push(res)
                return Promise.all(docs)
            }).then(res => {
                // console.log(res)
                return response.send({
                    transactions : res
                })
            }).catch(err => {
                console.log(err)
                if(err.toString().split('\n')[0] === 'Error: auth/wrong-password'){
                    // console.log('user id wrong')
                    return response.status(200).send({
                        code : "auth/wrong-password",
                        message : "The password is invalid or the user does not have a password."
                    })
                }else if(err.toString().split('\n')[0] === 'Error: data/incorrect-parameters'){
                    // console.log('user id wrong')
                    return response.status(200).send({
                        code : "data/incorrect-parameters",
                        message : "Parameters supplied are insufficient to complete the process."
                    })
                }
                return response.status(200).send(err)
            })
        });
    }
}

module.exports = ReportsAPI