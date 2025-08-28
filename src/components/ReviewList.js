import React from "react"
import Review from '../components/Review'


export default function ReviewList({reviews = []}) {
    
        return (
            //For each review in the list....
            //Return a review
            <div>
           {reviews.map((review, index) => (

                <Review key={index} review={review}/>
              ))}
             
            </div>
        )
    }
