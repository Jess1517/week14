import React, {Component} from 'react';
import Movie from '../components/Movie.js';
import styles from '../styles/MovieList.module.css';
import ReviewList from '../components/ReviewList';
import ReviewForm from './ReviewForm.js';


export default class MovieList extends Component {

    constructor() {
        super();

        this.movies = [
            {
                id: 1,
                img: '/child_play.jpeg',
                title: 'Childs Play',
                year: 1988,
                info: `Childs Play also known colloquially as Chucky is an American slasher media franchise created 
                by Don Mancini The films primarily focus on Chucky voiced by Brad Dourif the original films and 
                    television series, and Mark Hamill the reboot a notorious serial killer who frequently escapes 
                    death by performing a voodoo ritual to transfer his soul into a Good Guy doll.`,
                    rating:4,
                reviews: [
                    {
                    name: 'Chris',
                    rating:4,
                    text:'Pretty good',
                },
                
                
            ],
            
            
           },

            {
                id: 2,
                img: '/childs_play2.jpg',
                title: 'Childs Play 2',
                year: 1990 ,
                info:`Child's Play 2 is a 1990 American supernatural slasher film written by Don Mancini and directed by 
                John Lafia. It is a sequel to Child's Play (1988) and the second mainline installment in the Child's Play 
                franchise. The film set two years after the first film; it follows Charles Lee Ray (better known as Chucky) 
                continuing his pursuit for Andy Barclay,who was placed in foster care, and transferring his soul into him after being resurrected.` ,
                rating:3,
                reviews: [
                    {
                    name: 'Anthony',
                    rating:3,
                    text:'Needs improvement',
                },
                ],
                    },

            {
                id: 3,
                img:'/childs_play3.jpg',
                title: 'Childs Play 3',
                year: 1991 ,
                info: `Child's Play 3 is a 1991 American supernatural slasher film written by Don Mancini and directed by 
                Jack Bender. Brad Dourif reprises his role as Chucky while new cast members include Justin Whalin, Perrey
                 Reeves, and Jeremy Sylvers. It serves as a sequel to Child's Play 2 (1990) and the third mainline 
                 installment in the Child's Play franchise.`,
                 rating:5,
                reviews: [
                    {
                    name: 'Monica',
                    rating:5,
                    text:'Really enjoyed!',
                },
                ],
            },

            {
                id: 4,
                img:'/Bride_of_Chucky_poster.png',
                title: 'Bride of Chucky',
                year:1998,
                info: `In Lockport, New York[8] in 1998, Tiffany Valentine, Chucky's ex-girlfriend and accomplice,bribes 
                police officer Bob Bailey into selling her Chucky's remains. After murdering Bailey, she repairs the doll in
                 her trailer and performs a voodoo ritual to revive him. Chucky later springs to life and kills Tiffany's goth 
                 admirer, Damien Baylock, much to her delight. Soon after, the couple get into an argument when Tiffany learns 
                 Chucky never wanted to marry her. Tiffy angrily locks Chucky in a playpen and taunts him by giving him a bride doll.
                  Chucky later escapes and fatally electrocutes Tiffany before using a voodoo spell to transfer her soul into the bride 
                  doll in an act of vengeance.`,
                  rating:5,
                reviews: [
                    {
                    name: 'Jessica',
                    rating:5,
                    text:'One of my favorites!!',
                },
                ],
            },

            {
                id: 5,
                img:'/Seed_Of_Chucky.jpg',
                title: 'Seed of Chucky',
                year: 2004,
                info: `Seed of Chucky is a 2004 black comedy slasher film. It is the fifth mainline installment in the 
                Child's Play series, following Bride of Chucky. The film was written and directed by Don Mancini in his 
                directorial debut, and stars Jennifer Tilly, Redman, Hannah Spearritt, John Waters, Billy Boyd and Brad 
                Dourif. The film is set six years after Bride of Chucky and follows a young doll named Glen/Glenda, the 
                child of Chucky and Tiffany, resurrecting their parents, causing chaos.`,
                rating:4,
                reviews: [
                    {
                    name: 'Olivia',
                    rating:4,
                    text:'Okay, so so',
                },
                ],
            },

            {
                id: 6,
                img:'/Curse_of_Chucky.jpg',
                title: 'Curse of Chucky',
                year:2013 ,
                info: `Curse of Chucky is a 2013 American slasher film[2][3] written and directed by Don Mancini, who 
                created the franchise and wrote every previous entry. The film stars Fiona Dourif, Danielle Bisutti, 
                Brennan Elliott, Maitland McConnell, Chantal Quesnelle, Summer H. Howell, A Martinez, and Brad Dourif. 
                It is the sixth, and the first direct-to-video, mainline installment of the Child's Play franchise.`,
                rating:2,
                reviews: [
                    {
                    name: 'Francisco',
                    rating:2,
                    text:'Did not enjoy',
                },
                ],
            },

            {
                id: 7,
                img:'/Cult_of_Chucky.jpg',
                title: 'Cult of Chucky',
                year:2017,
                info: `Cult of Chucky is a 2017 American supernatural slasher film written and directed by Don Mancini. 
                The seventh mainlineinstallment of the Child's Play franchise, following the 2013 film Curse of Chucky, 
                it stars Fiona Dourif, Michael Therriault, Adam Hurtig, Alex Vincent, Jennifer Tilly, and Brad Dourif.`,
                rating:5,
                reviews: [
                    {
                    name: 'Mercedes',
                    rating:5,
                    text:'Would recommend',
                },
                ],
            },

            {
                id: 8,
                img:'/Childs_Play_reboot.jpg',
                title: 'Childs Play Reboot',
                year: 2019,
                info: `Child's Play is a 2019 horror film directed by Lars Klevberg from a screenplay written by Tyler 
                Burton Smith. It serves as a remake of the 1988 eponymous film and is the eighth installment in the Child's 
                Play franchise. The film stars Aubrey Plaza, Gabriel Bateman, Brian Tyree Henry, and Mark Hamill as the 
                voice of Chucky. It follows a family terrorized by a high-tech doll that malfunctions and becomes 
                subsequently hostile and murderous.`,
                rating:5,
                reviews: [
                    {
                    name: 'Angel',
                    rating:5,
                    text:'Very entertaining',
                },
                ],
            }

        ];
        }

    render() {
        return(
             <div className={styles.MovieListWrapper} >

             {this.movies.map((movie, index) => (
                <div key={movie.id}>
            <Movie
            id={movie.id}
            img={movie.img}
            title={movie.title}
            year={movie.year}
            info={movie.info}
            rating={movie.rating}
            />

            
            <ReviewForm/>
            <ReviewList reviews={movie.reviews} />
             </div>
             ))}
            </div>
         )

    }
}