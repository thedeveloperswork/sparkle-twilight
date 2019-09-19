import React, {Component } from 'react';
import Presentation from './Presentation';
class Container extends Component{
    state = {}
    componentDidMount(){
        const uid = this.props.middleware.state.user.uid
        const date = new Date()
        const collectionURI = 'TRANSACTIONS/'+uid+"/"+date.getFullYear()
        const documentURI = date.getMonth()+"-"+date.getDate()
        const ref = this.props.middleware.state.firestore.collection(collectionURI).doc(documentURI)
        console.log(ref)
        ref.get().then(docs => {
            const data = docs.data()
            const table = []
            for(let i in data){
                console.log(i)
                for(let j in data[i]){
                    // console.log(j)
                    const divs =[]
                    for(let k in data[i][j].items){
                        // console.log(k)
                        if(data[i][j].items[k]){
                            const jsx = (
                                <div key={k}>
                                    {data[i][j].items[k].name}
                                </div>
                            )
                            divs.push(jsx)
                        }
                    }
                    const jsx = (
                        <tr key={j}>
                            <td><button className="btn btn-light" type="button" onClick={this.print_bill}>PRINT</button></td>
                            <td>{i}</td>
                            <td>{divs}</td>
                            <td>{data[i][j].total}</td>
                            <td>{j}</td>
                        </tr>
                    )
                    table.push(jsx)
                }
            }
            this.setState({
                transactionsToday : table
            })
        })

    }
    print_bill = () => {
        console.log()
    }
    render() {  
        return(
            <Presentation 
                {...this.state}
            />
        );
    }
}
export default Container;