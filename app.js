async function loadData() {
    document.body.style.fontFamily = "Arial, sans-serif";
    document.body.style.backgroundColor = "#F3F4F6";
    document.body.style.display = "flex";
    document.body.style.flexWrap = "wrap";
    document.body.style.justifyContent = "center";
    document.body.style.gap = "16px";

  const response = await fetch("https://fakestoreapi.com/products");
  const data = await response.json();
  console.log(data);

  for (let i = 0; i < data.length; i++) {
    console.log(data[i].id);
    console.log(data[i].title);

    const card = document.createElement("div");
    card.style.height = "280px";
    card.style.width = "250px";
    card.style.backgroundColor =  "#FFFFFF";
    card.style.marginTop = "25px";
    card.style.paddingLeft = "40px"

    const titleTag = document.createElement("p");
    titleTag.innerText = data[i].title.substring(0, 30);

    const imgTag = document.createElement("img");
    imgTag.src = data[i].image;
    imgTag.style.height = "150px";
    imgTag.style.width = "200px";

    card.append(titleTag);
    card.append(imgTag);
    document.body.append(card);
  }
}

loadData();