const mainContainer = document.querySelector(".sec-1");

let dbImagesArray =[];
const fetchDBCharacters = async () => {
  const response = await fetch("https://dragonball-api.com/api/characters");
  const result = await response.json();
  dbImagesArray = result.items;
  return dbImagesArray;
};

const insertDBCharacters = async () => {
  const dbCharacters = await fetchDBCharacters(); 
  dbImagesArray.map((eachItem) => {
    console.log(eachItem);
    // container
    const container = document.createElement("div");
    container.classList.add("container");

    // card-1
    const card1 = document.createElement("div");
    card1.classList.add("card1-styles");

    // card-2
    const card2 = document.createElement("div");
    card2.classList.add("card2-styles");

    // images
    const imgEle = document.createElement("img");
    imgEle.src = eachItem.image;
    imgEle.classList.add("image-styles");

    // names
    const name = document.createElement("h1");
    name.textContent = eachItem.name;

    // race - gender
    const raceGender = document.createElement("h4");
    raceGender.textContent = eachItem.race + " - " + eachItem.gender;

    // base ki
    const baseKi = document.createElement("h4");
    baseKi.textContent = "Base KI:" + eachItem.ki;

    // Max ki
    const maxki = document.createElement("h4");
    maxki.textContent = "Total KI: " + eachItem.maxKi;

    // Affiliation
    const affli = document.createElement("h4");
    affli.textContent = "Affiliation: " + eachItem.affiliation;

    mainContainer.appendChild(container);
    container.appendChild(card1);
    container.appendChild(card2);
    card1.appendChild(imgEle);
    card2.appendChild(name);
    card2.appendChild(raceGender);
    card2.appendChild(baseKi);
    card2.appendChild(maxki);
    card2.appendChild(affli);
  });
  return dbCharacters;
};

try {
  insertDBCharacters();
} catch (error) {
  console.log("error occured:" + error);
}