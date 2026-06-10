window.onload = function () {
    renderAllIdeas("character");
}

document.getElementById("categories").addEventListener("change", () => {
    renderAllIdeas(document.getElementById("categories").value);
});

function renderAllIdeas(category) {
  fetch("data/names.json")
    .then((response) => response.json())
    .then((data) => {
      const ideasContainer = document.getElementById("ideas");

      switch (category) {
        case "character":
          ideasContainer.innerHTML = "";
          data.characters.forEach((character) => {
            let idea = document.createElement("img");
            idea.style.width = "100px";
            idea.src = character.img;
            ideasContainer.appendChild(idea);
          });
          break;

        case "pose":
          ideasContainer.innerHTML = "";
          data.poses.forEach((pose) => {
            let idea = document.createElement("img");
            idea.style.width = "100px";
            idea.src = pose.img;
            ideasContainer.appendChild(idea);
          });
          break;

        case "clothes":
          ideasContainer.innerHTML = "";
          data.clothes.forEach((cloth) => {
            let idea = document.createElement("img");
            idea.style.width = "100px";
            idea.src = cloth.img;
            ideasContainer.appendChild(idea);
          });
          break;

        case "places":
          ideasContainer.innerHTML = "";
          data.places.forEach((place) => {
            let idea = document.createElement("img");
            idea.style.width = "100px";
            idea.src = place.img;
            ideasContainer.appendChild(idea);
          });
          break;

        case "tutorials":
          ideasContainer.innerHTML = "";
          data.tutorials.forEach((tutorial) => {
            let idea = document.createElement("img");
            idea.style.width = "100px";
            idea.src = tutorial.img;
            ideasContainer.appendChild(idea);
          });
          break;
      }
    });
}
