import React from 'react';

class Presentation extends React.Component {

    render(){
        return (
              <form onSubmit={this.props.submit}>
                {this.props.error}
                <div>
                    <label>Select Product</label>
                    <select defaultValue="" name="productId" onChange={this.props.loadCategories}>
                            {this.props.items}
                    </select>
                    <br/>
                    <button nam="submit" onClick={this.props.submit}>REMOVE</button>

                </div>
              </form>
        )
    }
}

export default Presentation;