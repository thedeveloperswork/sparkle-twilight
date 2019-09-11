import React from 'react';

class Presentation extends React.Component {
    
    render(){
        return (        
          <form onSubmit={this.props.submit}>
            {this.props.error}
            <div>
              <label>Mobile No. *</label>
              <input type="text" required placeholder="0123456789" onChange={this.props.updation} name="phoneNumber"/>
            </div>   
            <div>
              <label>Name *</label>
              <input type="text" disabled={this.props.btnDisabled} required placeholder="Developers@Work" onChange={this.props.updation} name="displayName" value={this.props.displayName} />
            </div>
            <div>
              <label>Email *</label>
              <input type="text" disabled={this.props.btnDisabled} required placeholder="developerswork@developers.work" onChange={this.props.updation} name="email" value={this.props.email}/>
            </div>
            <div>
              <label>Address *</label>
              <textarea type="text" disabled={this.props.btnDisabled} required placeholder="Planet Earth" onChange={this.props.updation} name="address" value={this.props.address}/>
            </div>
            <div>
              <label>Role *</label>
              <select disabled={this.props.btnDisabled} onChange={this.props.updation} name="role" value={this.props.role}>
                <option value="">---</option>
                <option value="ADMIN">ADMIN</option>
                <option value="OPERATOR">OPERATOR</option>
                <option value="USER">CUSTOMER</option>
              </select>
            </div>
            <button type="submit" disabled={this.props.btnDisabled} onClick={this.props.submit}>UPDATE</button>
          </form>
        )
    }
}

export default Presentation;