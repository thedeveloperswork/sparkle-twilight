import React from 'react';
import {Button, FormControl } from 'react-bootstrap';
import FormLabel from 'react-bootstrap/Form';

class Presentation extends React.Component {

    render(){
        return (
              <form onSubmit={this.props.submit}>
                {this.props.error}
                <div>
                    <FormLabel style={{fontSize: 17}}>Name of the Product</FormLabel>
                    <FormControl type="text" style={{marginBottom: '10px',width: '250px'}} name="productName" onChange={this.props.update} placeholder="HAIR DYE"/>
                    <FormLabel style={{fontSize: 17}}>Category of Product</FormLabel>
                    <select defaultValue=""  name="parent" onChange={this.props.loadCategories}>
                            {this.props.items}
                    </select>
                    <FormLabel style={{fontSize: 17}}>Description of Product</FormLabel>
                    <textarea type="text" style={{marginBottom: '10px',width: '250px'}} name="description" onChange={this.props.update} placeholder="BRIEF INFORMATION ABOUT THE PRODUCT"/>
                    <FormLabel style={{fontSize: 17}}>Price</FormLabel>
                    <FormControl type="text" style={{marginBottom: '10px',width: '200px'}} name="price" onChange={this.props.update} placeholder="999"/>
                    <Button nam="submit" onClick={this.props.submit} >Submit</Button>

                </div>
              </form>
        )
    }
}

export default Presentation;