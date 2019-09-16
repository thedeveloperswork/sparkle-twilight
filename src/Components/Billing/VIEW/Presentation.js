import React from 'react';

class Presentation extends React.Component {
    render(){
        return (
            <div>
              <form onSubmit={this.props.submit}>
                {this.props.error}
                <div className="container">
                    <table width="100%" border="1">
                        <tbody>
                            <tr>
                                <th>CUSTOMER MOBILE NO.</th>
                                <th>ITEMS PURCHASED</th>
                                <th>COST</th>
                                <th>TIME</th>
                            </tr>
                            {this.props.transactionsToday}
                        </tbody>
                    </table>
                </div>
              </form>
            </div>
        )
    }
}

export default Presentation;