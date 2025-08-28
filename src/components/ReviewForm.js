import React, {Component} from 'react';
import Stars from './Stars';

export default class ReviewForm extends Component {
    constructor() {
        super();
        this.state = {
            rating:0,
            name: '',
            text: '',
        };
    }

handleName = (e) => {
    this.setState({name: e.target.value});
};

handleText = (e) => {
    this.setState({text: e.target.value});
};

handleRating = (rating) => {
    this.setState({rating});
};

handleSubmit = (e) => {
    e.preventDefault();

    const review = {
        name: this.state.name,
        text: this.state.text,
        rating: this.state.rating,
        
    };

    if(this.props.onSubmit) {
        this.props.onSubmit(review);
    }

    this.setState({name:'', text:'', rating: 0});
};


    render() {
        return(
            <form onSubmit={this.handleSubmit}>
                <label>Rating:</label>

                <Stars 
               value={this.state.rating}
               onChange={this.handleRating}
               readOnly={false}
                
                />

                <label>Name:</label>

                <input 
                value={this.state.name}
                onChange={this.handleName}
                />


                <label>Review:</label>
               <textarea 
               value={this.state.text}
               onChange={this.handleText} 
               
               />


               
              <button type= "submit">Post Review</button> 

            </form>
        );
        

         
        
    }
}