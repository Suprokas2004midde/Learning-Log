import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

function App(){
    return (
        <div>
            <p>Hi how are you ?</p>
        </div>
    )
}
//React has some predefined method/Rules how it can generate parseTree and and expects which data to come first.
// SSSo, if we call this method to run in react Render method it will not work.
// const ReactElement ={
//     type: 'a',
//     props: {
//         href: 'https://google.com',
//         target: '_blank'
//     },
//     Children: 'Click me to visit google'
// }
const reactElement = React.createElement(
    'a',
    {
        'href': "https://google.com",
        'target': '_blank'
    }, 'Visit Google'
    )

createRoot(document.getElementById('root')).render(
    reactElement // here it is an Object sso we can't use it as <reactElement />...
)