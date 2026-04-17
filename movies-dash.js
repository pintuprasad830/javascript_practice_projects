var movies = ["Dhurandhar", "Project Hail Mary"];



function LoadMovies(){

    document.getElementById("lstMovies").innerHTML = "";

    movies.map(function(movie){

        var option = document.createElement("option");

        option.text = movie.toUpperCase();

        option.value = movie;

        document.getElementById("lstMovies").appendChild(option);

    })

    document.getElementById("lblCount").innerHTML = `Total Count of Movies : ${movies.length}`;

}



function AddClick(){

    var movieName = document.getElementById("txtMovie").value;

    movies.push(movieName);

    alert(`${movieName}\nAdded to list`);

    LoadMovies();

    document.getElementById("txtMovie").value = "";

}



function SortAsc(){

    movies.sort();

    LoadMovies();

}

function SortDesc(){

    movies.sort();

    movies.reverse();

    LoadMovies();

}



function DeleteClick(){

    var selectedMovieName = document.getElementById("lstMovies").value;

    var selectedMovieIndex = movies.indexOf(selectedMovieName);

    var choice = confirm(`Are you sure?\nWant to delete ${selectedMovieName}`);

    if(choice==true){

         movies.splice(selectedMovieIndex, 1);

         LoadMovies();

    }

}



function ClearAll(){

    movies.length = 0;

    LoadMovies();

}



function EditClick(){

    var selectedMovieName = document.getElementById("lstMovies").value;

    document.getElementById("txtEditMovie").value = selectedMovieName;

}



function SaveClick(){

    var selectedMovieName = document.getElementById("lstMovies").value;

    var selectedMovieIndex = movies.indexOf(selectedMovieName);

    movies[selectedMovieIndex] = document.getElementById("txtEditMovie").value;

    LoadMovies();

}


