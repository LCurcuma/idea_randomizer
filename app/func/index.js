function setIdea(category) {
    fetch("data/names.json")
      .then((response) => response.json())
        .then((data) => {
            const length = data.length;
            let ideaNumber = generateImage(length);
            document.getElementById("ideaImage").src = data[ideaNumber].img;
            document.getElementById("ideaImage").alt = data[ideaNumber].name;
            document.getElementById("ideaImage").style = "";
            document.getElementById("ideaText").innerHTML = data[ideaNumber].name;
      });
    
}

function generateImage(length) {
    const randomNumber = Math.floor(Math.random() * length);

    return randomNumber;
}