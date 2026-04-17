function LoadRecipies(){

     fetch('https://dummyjson.com/recipes')

     .then(function(response){

         return response.json();

     })

     .then(function(data){

           data.recipes.map(function(recipie){

                 var div = document.createElement("div");

                 div.className = "card p-2 m-2";

                 div.style.width = "250px";

                 div.innerHTML = `

                   <img class="card-img-top" src=${recipie.image} height="150">

                   <div class="card-header" style="height:100px">

                      ${recipie.name}

                   </div>

                   <div class="card-body">

                       <dl>

                          <dt>Preparation Time </dt>

                          <dd>${recipie.prepTimeMinutes} MIN</dd>

                          <dt>Rating</dt>

                          <dd>${recipie.rating} <span class="bi bi-star-fill text-success"></span></dd>

                       </dl>

                   </div>

                   <div class="card-footer">

                       <button onclick="InstructionsClick(${recipie.id})" data-bs-toggle="modal" data-bs-target="#details" class="btn btn-warning w-100">Instructions</button>

                       <div class="modal fade" id="details">

                         <div class="modal-dialog modal-dialog-scrollable">

                            <div class="modal-content">

                               <div class="modal-header">

                                    <h3>Instructions</h3>

                                    

                               </div>

                               <div class="modal-body">

                                  <div id="modalTitle"></div>

                                  <ul id="lstInstructions">

                                  </ul>

                               </div>

                               <div class="modal-footer">

                                  <button class="btn btn-warning" data-bs-dismiss="modal"> OK </button>

                               </div>

                            </div>

                         </div>

                       </div>

                   </div>

                 `;

                 document.getElementById("featured-container").appendChild(div);

           })

     })

}



function InstructionsClick(id){

     fetch(`https://dummyjson.com/recipes/${id}`)

     .then(function(response){

         return response.json();

     })

     .then(function(recipe){

         document.getElementById("modalTitle").innerHTML = recipe.name;

         recipe.instructions.map(function(instruction){

             var li = document.createElement("li");

             li.innerHTML = instruction;

             document.getElementById("lstInstructions").appendChild(li);

         })

     })

}


