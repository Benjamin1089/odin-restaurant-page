function makeAboutMaker() {
    let makeAbout = function() {
        let header = document.createElement("h1");
        header.textContent = "About Us";
        let div1 = document.createElement("div");
        let div2 = document.createElement("div");
        let header2 = document.createElement("h2");
        header2.textContent = "Here's why we're so great!";
        let paragraph = document.createElement("p");
        paragraph.textContent = 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium. Integer tincidunt. Cras dapibus. Vivamus elementum semper nisi. Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue. Curabitur ullamcorper ultricies nisi. Nam eget dui. Etiam rhoncus. Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing sem neque sed ipsum. Nam quam nunc, blandit vel, luctus pulvinar, hendrerit id, lorem. Maecenas nec odio et ante tincidunt tempus. Donec vitae sapien ut libero venenatis faucibus. Nullam quis ante. Etiam sit amet orci eget eros faucibus tincidunt. Duis leo. Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna. Sed consequat, leo eget bibendum sodales, augue velit cursus nunc,';
        let picture = document.createElement("img");
        picture.src = './images.png';
        let mainContainer = document.querySelector('#content');
        mainContainer.append(header);
        mainContainer.append(div1);
        div1.append(div2);
        div1.append(picture);
        div2.append(header2);
        div2.append(paragraph);
    }
    return makeAbout;
}

let createAboutPage = makeAboutMaker();
export {createAboutPage};