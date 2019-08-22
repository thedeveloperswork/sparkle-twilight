import React from 'react';

class Presentation extends React.Component {
    
    render(){
        return (
          <div>
            <h1>Catalog</h1>
            <div>
              <select >
                <option value="catalog" selected>Categories</option>
                <option value="UL">Upper Lip</option>
              </select>
              <select >
                <option value="catalog" selected>Categories</option>
                <option value="UL">Upper Lip</option>
               
              </select>
            </div>

          </div>
        )
    }
}

export default Presentation;