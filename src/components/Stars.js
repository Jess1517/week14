import React from 'react';
import Box from '@mui/material/Box';
import Rating from '@mui/material/Rating';




export default function Stars({value, onChange, readOnly = false}) {
    return (
         <Box> 
       
            <Rating
            name="movie-rating"
            value={Number(value)||0}
            precision={0.5}
            onChange={(event, newValue) => {
                if (onChange) onChange(newValue);
            }}
            readOnly={readOnly}
    
        />
            </Box>
       );
    }




//export default class Stars extends Component {
   // render () {
       //return (
        // <Box> 
       
            //<Rating
            //name="movie-rating"
            //defaultValue={Number(this.props.value) ||0}
            //precision={0.5}
            //readOnly
    
        ///>
           // </Box>
       //);
    ////}
//}