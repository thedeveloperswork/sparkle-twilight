class TransactionAPI{
    constructor(server,firebase){
        const app = server
        const admin = firebase

        app.post('/securePayment',(request,response)=>{
            //console.log(request)
            const token = request.baseUrl.toString().split('/')[2]
            return admin.auth().verifyIdToken(token)
            .then(res => {
                //console.log(res.user_id,request.body.uid)
                if(res.user_id !== request.body.uid)
                    return response.status(404).send({
                        code : "auth/wrong-password",
                        message : "The password is invalid or the user does not have a password."
                    })
                const url = request.body.username
                return firebase.database().ref(url).once('value')
            }).then(res => {
                const data = res.val()
                //console.log(data)
                let cost = 0
                for(let i in data.items){
                    // console.log(i)
                    cost += data.items[i].cost
                }
                if(cost !== data.total){
                    return response.send({
                        code : "data/wrong-information",
                        message : "data seems to be incorrect, please start the transaction again"
                    });
                }
                return data
            }).then(res => {
                // res = res.val()
                // console.log(res)
                return firebase.firestore().collection('TRANSACTIONS/'+request.body.branchName+'/'+request.body.year).doc(request.body.month+'-'+request.body.day).set({
                    [request.body.username] : {
                        items : res.items,
                        total : res.total
                    }
                },{merge:true})
            }).then(res => {
                return response.send({
                    data : res,
                    message: "Ready"
                })
            }).catch(err => {
                console.log(err)
                return response.status(500).send(err)
            })
        });

    }
}

module.exports = TransactionAPI