import Axios from 'axios'
import Firebase from 'firebase/app';
import 'firebase/auth';
import 'firebase/firestore';
import 'firebase/database';
import 'firebase/storage';

class Middleware{
    state = {}
    constructor(){
        this.serverURL = "http://localhost:5001/sparkle-twilight/us-central1"
        this.serverURL = "https://us-central1-sparkle-twilight.cloudfunctions.net"
    }

    intialiseApp = (JSONConfig,callback) => {
        Firebase.initializeApp(JSONConfig)
        this.state.firebase = Firebase
        this.state.auth = this.state.Firebase.auth();
        this.state.firestore = this.state.Firebase.firestore();
        this.state.database = this.state.Firebase.database();
        this.state.storage = this.state.Firebase.storage();
        this.state.auth.onAuthStateChanged((user) => {
            if (user) {
                callback({
                    user : user
                });
            } else {
            }
        });
    }

    getFirebaseConfig = (callback) => {
        const JSONConfig = localStorage.getItem('sparkleTwilight_firbaseConfig')
        if(JSONConfig){
            this.intialiseApp(JSONConfig,callback)
        }
        else{
            Axios.post(this.firebaseUrl+"/getFirebaseConfig",{password : "real password"})
            .then(res => {
                localStorage.setItem('sparkleTwilight_firbaseConfig',res.toString())
                this.intialiseApp(res.toString(),callback)
            }).catch(err => {
                callback({
                    code : 'network-error',
                    message : 'please check your internet connection and try again'
                })
            });
        }
    }
}
export default Middleware