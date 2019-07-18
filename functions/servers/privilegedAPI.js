
class privilegedAPI{
    constructor(server,firebase){
        const app = server
        const admin = firebase

        app.post('/createItem',(request,response)=>{
            console.log(request)
            const token = request.baseUrl.toString().split('/')[2]
            return response.send({
                got : token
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