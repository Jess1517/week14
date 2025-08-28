import React, {Component} from 'react';
import styles from '../styles/Movie.module.css';
import Stars from './Stars';
import ReviewForm from './ReviewForm';

export default class Movie extends Component {
    
 constructor(props) {
    super(props)

    this.id = props.id;
    this.img = props.img;
    this.title = props.title;
    this.year = props.year;
    this.info = props.info;
    this.rating = props.rating;

    this.state = {
        reviews:[],
    };
 }

 handleAddReview = (review) => {
    this.setState((prevState) => ({
        reviews: [...prevState.reviews, review],
    }));
 };

 render() {
    return (
    <div className={styles.movieWrapper}>
        <img height="350px" src={this.img} alt={this.title}></img>
        <h4>{this.title} {this.year}</h4>

     <Stars 
     value={
        this.state.reviews.length >0 
        ? this.state.reviews.reduce((acc, r) => acc + r.rating, 0) / this.state.reviews.length
       :this.rating
     }
     readOnly={true}
/>

        <p>{this.info}</p>

        <div>
            {this.state.reviews.map((r, index) => (
                <div key={index}>
                    <strong>{r.name} - {r.rating}</strong>
                    <p>{r.text}</p>
                    </div>
            ))}
        
    </div>

    <ReviewForm onSubmit={this.handleAddReview} />
    </div>
    );
 }
}