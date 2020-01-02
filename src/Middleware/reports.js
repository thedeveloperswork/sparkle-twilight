import Axios from 'axios'

class Reports{
    constructor(state){
        this.state = state
        this.serverURL = this.state.serverURL
    }

    getReports = (callback) => {
        const date = new Date()
        const data = {
            uid : this.state.user.uid,
            date : {
                year : date.getFullYear(),
                month : date.getMonth(),
                date : date.getDate()
            },
        }
        const output =  [{
            transactionNumber : 99,
        total : 100,
        items : [{
            id : "bkfgdkjfhg",
            price : 500,
            name : "BASIC HAIRCUT"
        },{
            id : "dvkjdhdnvlhe",
            price : 100,
            name : "BASIC NAILS"
        }] 
        }
        ]

        callback(output)
        // this.state.auth.currentUser.getIdToken().then(token => {
        //     Axios.post(this.serverURL+'/api/v1/'+token+'/userTransactions',data)
        //     .then(res => {
        //         console.log(res)
        //         callback(res)
        //     }).catch(err => {
        //         console.log(err)
        //         callback({
        //             code : 'crashed',
        //             message : 'Problem with something'
        //         })
        //     })
        // }).catch(err => {})
    }

}

export default Reports