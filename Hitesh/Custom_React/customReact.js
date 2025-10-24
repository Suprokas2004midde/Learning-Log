function renderElement(reactElement,container){
    const domElement = document.createElement(reactElement.type);
    domElement.innerHTML = reactElement.Children;

 //   version-1.0...
 /*
   domElement.setAttribute('href', reactElement.props.href);
    domElement.setAttribute('target', reactElement.props.target);
    container.appendChild(domElement);
 */
 // version-2.0 ...
    for (const property in reactElement.props) {
        if(property === 'children') continue;
        domElement.setAttribute(property, reactElement.props[property]);
    }
    container.appendChild(domElement);
}

const reactElement ={
    type: 'a',
    props: {
        href: 'https://google.com',
        target: '_blank'
    },
    Children: 'Click me to visit google'
}
//In m custom react i can create my own object and for that object i can write my own render method.
const mainReact =document.getElementById("root"); 
renderElement(reactElement,mainReact);