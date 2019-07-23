import React from 'react';

class Presentation extends React.Component {
    
  render(){
    return (
      <div>
        <h1> Categories</h1>
        <div>
          <label>Name</label>
          <input type="text" placeholder="type here" name="name"/>
        </div>
        <div>
          <label>slug</label>
          <input type="slug" placeholder="type here" name="slug"/>
        </div>
        <div>
          <label>parent Category</label>
          <input list="a" placeholder="none"name="a"/>
          <datalist id="a">
            <option value="1"></option>
            <option value="2"></option>
            <option value="3"></option>
            <option value="4"></option>
            <option value="5"></option>
          </datalist>
        </div>
        <div>
        <label>Description</label>
        <br/>
        <textarea></textarea>
        </div>
        <button type="submit">Add New Customer</button>

      </div>



    )
  }
}

export default Presentation;