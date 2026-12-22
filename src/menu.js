function makeMenuPageMaker() {
    let menuMaker = function() {
        let heading = document.createElement("h1");
        heading.textContent = 'Our Menu';
        let picture = document.createElement("img");
        picture.src = './images.png';
        let list = document.createElement("ul");
        let item1 = document.createElement("li");
        let item2 = document.createElement("li");
        let item3 = document.createElement("li");
        let item4 = document.createElement("li");
        let item5 = document.createElement("li");
        item1.textContent = 'Spaghetti Carbonarra';
        item2.textContent = 'Penne alla Vodka';
        item3.textContent = 'Trofie al Pesto';
        item4.textContent = 'Tagliatelle al Ragù';
        item5.textContent = 'Cacio e Pepe';
        let container = document.querySelector('#content');
        container.append(heading);
        container.append(picture);
        container.append(list);
        list.append(item1);
        list.append(item2);
        list.append(item3);
        list.append(item4);
        list.append(item5);
    }
    return menuMaker;
}

let menuMaker = makeMenuPageMaker();
export {menuMaker};