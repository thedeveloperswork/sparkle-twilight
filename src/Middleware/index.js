import Axios from 'axios'
import client from 'firebase/app';
import 'firebase/auth';
import 'firebase/firestore';
import 'firebase/database';
import 'firebase/storage';

import Controller from './controller'

class Middleware{
    state = {
        firebase : client,
        ready : false
    }
    constructor(){
        this.middleware = new Controller(this.state)
        this.signin = this.middleware.signin
        this.getFirebaseConfig = this.middleware.getFirebaseConfig
        this.intialiseApp = this.middleware.intialiseApp
    }
}
export default Middleware