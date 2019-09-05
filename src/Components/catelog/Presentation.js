import React from 'react';

class Presentation extends React.Component {

    render(){
        return (
              <form onSubmit={this.props.submit}>
                {this.props.error}
                <div>
                    <h2>Catalog page</h2>
                    <h3>Add product</h3>
                    <label>Name of the Product</label>
                    <input type="text" name="productName" onChange={this.props.update} placeholder="cutting"/><br/>
                    <label>Category of Product</label>
                    <select defaultValue="" name="parent" onChange={this.props.loadCategories}>
                            {this.props.items}
                    </select>
                    <br/>
                    <label>Description of Product</label>
                    <textarea type="text" name="description" onChange={this.props.update} placeholder="enter the description"/><br/>
                    <label>Price</label>
                    <input type="text" name="price" onChange={this.props.update} placeholder="enter the price"/><br/>
                    <button nam="submit" onClick={this.props.submit} >Submit</button>

                </div>
              </form>
        )
    }
}

export default Presentation;