function setIdea(category) {
  fetch("data/names.json")
    .then((response) => response.json())
    .then((data) => {
      let length = null;
      ideaNumber = null;

      switch (category) {
        case "character":
          length = data.characters.length;
          ideaNumber = generateImage(length);
          document.getElementById("ideaImage").src =
            data.characters[ideaNumber].img;
          document.getElementById("ideaImage").alt =
            data.characters[ideaNumber].name;
          document.getElementById("ideaImage").style = "";
          document.getElementById("ideaText").innerHTML =
            data.characters[ideaNumber].name;
          break;

        case "pose":
          length = data.poses.length;
          ideaNumber = generateImage(length);
          document.getElementById("ideaImage").src = data.poses[ideaNumber].img;
          document.getElementById("ideaImage").alt =
            data.poses[ideaNumber].name;
          document.getElementById("ideaImage").style = "";
          document.getElementById("ideaText").innerHTML =
            data.poses[ideaNumber].name;
          break;

        case "clothes":
          length = data.clothes.length;
          ideaNumber = generateImage(length);
          document.getElementById("ideaImage").src =
            data.clothes[ideaNumber].img;
          document.getElementById("ideaImage").alt =
            data.clothes[ideaNumber].name;
          document.getElementById("ideaImage").style = "";
          document.getElementById("ideaText").innerHTML =
            data.clothes[ideaNumber].name;
          break;

        case "places":
          length = data.places.length;
          ideaNumber = generateImage(length);
          document.getElementById("ideaImage").src =
            data.places[ideaNumber].img;
          document.getElementById("ideaImage").alt =
            data.places[ideaNumber].name;
          document.getElementById("ideaImage").style = "";
          document.getElementById("ideaText").innerHTML =
            data.places[ideaNumber].name;
          break;

        case "tutorials":
          length = data.tutorials.length;
          ideaNumber = generateImage(length);
          document.getElementById("ideaImage").src = data.tutorials[ideaNumber].img;
          document.getElementById("ideaImage").alt =
            data.tutorials[ideaNumber].name;
          document.getElementById("ideaImage").style = "";
          document.getElementById("ideaText").innerHTML =
            data.tutorials[ideaNumber].name;
          break;
      }
    });
}

function generateImage(length) {
  const randomNumber = Math.floor(Math.random() * length);

  return randomNumber;
}
