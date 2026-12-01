const viewer = WALK.getViewer();
viewer.play();

viewer.onSceneReadyToDisplay(() => {
    createBanner();
    createPlaceNavigation();
});

const createBannerButton = (id, imageUrl, callback) => {
    const banner = $(`<div class='logo-button' id='${id}'><img src='${imageUrl}' /></div>`);
    banner.on('click', callback);
    return banner;
}

const createBanner = () => {
    const teelabs = createBannerButton('teelabs-logo', '../assets/images/logo-teelabs.png', () => window.open('http://teevr.com/', '_blank'));
    const npopia = createBannerButton('npopia-logo', '../assets/images/logo-npopia.png', () => window.open('http://npopia.org/', '_blank'));
    const rent = createBannerButton('rent-button', '../assets/images/icon-rent.png', () => window.open('http://npopia.org/space/request.html', '_blank'));
    $("body").append(teelabs, npopia, rent);
}

const createPlaceButton = (place, callback) => {
    const button = $(`<div class='view ui-hoverable ui-panel place-button'>${place}</div>`);
    button.on('click', callback);
    return button;
}

const createPlaceNavigation = () => {
    const navigation = $("<div class='ui-scrollbar place-navigation' id='place-list-items'></div>");
    const pray = createPlaceButton('회의실, 기도실', () => changeLocation('pray'));
    const room417 = createPlaceButton('d/p', () => changeLocation('room417'));
    const room418 = createPlaceButton('낙원홀', () => changeLocation('room418'));
    const room500 = createPlaceButton('공익경영센터', () => changeLocation('room500'));
    const room520 = createPlaceButton('엔피오피아홀', () => changeLocation('room520'));
    
    navigation.append(pray, room417, room418, room500, room520);
    $("#view-list-folder").before(navigation);
}

const changeLocation = (place) => window.location.href=`../${place}`;