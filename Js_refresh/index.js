


function customRender(Ele, container){
    // const domElement = document.createElement(Ele.type);
    // domElement.innerHTML = Ele.children;
    // domElement.setAttribute('type', Ele.type)
    // domElement.setAttribute('target', Ele.props.href)

    // container.appendChild(domElement)


    
}

const reactElement = {
    type: 'a',
    props: {
        href: 'https://github.com/',
        target:'_blank',

    },
    children: 'Click to visit Github'
}

const mainContainer = document.querySelector('#root');

customRender(reactElement, mainContainer);

