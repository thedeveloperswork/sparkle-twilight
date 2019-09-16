class TransactionAPI{
    constructor(server,firebase){
        const app = server
        const admin = firebase

        app.post('/securePayment',(request,response)=>{
            //console.log(request)
            if(!request.body.username || !request.body.uid || !request.body.date)
                throw new Error('data/incorrect-parameters')
            const token = request.baseUrl.toString().split('/')[2]
            return admin.auth().verifyIdToken(token)
            .then(res => {
                //console.log(res.user_id,request.body.uid)
                if(res.user_id !== request.body.uid)
                    throw new Error('auth/wrong-password')
                const url = request.body.username
                return firebase.database().ref(url).once('value')
            }).then(res => {
                const data = res.val()
                if(!data)
                    throw new Error('data/wrong-information')
                if(!data.items)
                    throw new Error('data/wrong-information')
                //console.log(data)
                let cost = 0
                for(let i in data.items){
                    // console.log(i)
                    cost += data.items[i].cost
                }
                // if(cost !== data.total)
                //     throw new Error('data/wrong-information')
                return data
            }).then(res => {
                // res = res.val()
                // console.log(res)
                return firebase.firestore().collection('TRANSACTIONS/'+request.body.uid+'/'+request.body.date.year).doc(request.body.date.month+'-'+request.body.date.day).set({
                    [request.body.username] : {
                        [request.body.date.timestamp] : {
                            items : res.items,
                            total : res.total,
                            date : request.body.date
                        }
                    }
                },{merge:true})
            }).then(res => {
                const url = request.body.username
                return firebase.database().ref(url).set({})
            }).then(res => {
                return response.send({
                    data : res,
                    message: "Ready"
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
                }else if(err.toString().split('\n')[0] === 'Error: data/wrong-information'){
                    // console.log('user id wrong')
                    return response.status(200).send({
                        code : "data/wrong-information",
                        message : "data seems to be incorrect, please start the transaction again"
                    })
                }
                return response.status(500).send(err)
            })
        });

    }
}

module.exports = TransactionAPI