import React, { Component } from "react";

export default class Review extends Component {
    render() {
        return (
        <div>
            <h4>
            {this.props.review.name} - {this.props.review.rating}
            </h4>
            <p>{this.props.review.text}</p>
            </div>
        );
    }
}