import React from 'react';
import CustomerForm from './customerForm'

class Presentation extends React.Component {
    render(){
      console.log(this.props)
        return (
         
          <form>
            <div>
              <label>Mobile No*</label>
              <input type="text" placeholder="9440206589" onChange={this.props.updation} name="customer_mobile"/>
            </div>
            {
              (() => {
                if(this.props.mobile.length === 10){
                  return <CustomerForm/>
                }
              })()
            }
          </form>
        )
    }
}

export default Presentation;