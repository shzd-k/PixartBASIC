//global variables

const App = {
    theme : {
        Highlight_color  : "cyan",
        default_color    : "white"
    },
    Views : {
        HomeView : document.getElementById("HomeView"),
        EditorView : document.getElementById("EditorView"),
    }
}
let PENCOLOR = '#0a0a0a'
const EDITOR = {
    ProjectCreated : false,
    Resolution : 16,
    CANVAS : document.getElementById('screen'),
}


function setResolution( res ){
    if(!EDITOR.ProjectCreated){
        EDITOR.Resolution = res
        document.getElementById('res64').style.color = 'white'
        document.getElementById('res32').style.color = 'white'
        document.getElementById('res16').style.color = 'white'
        document.getElementById('res8').style.color = 'white'
        document.getElementById(`res${res}`).style.color = App.theme.Highlight_color
    }
    Instantiate()
}
function Instantiate(){
    EDITOR.ProjectCreated = true;
    App.Views.EditorView.style.display = 'flex';
    App.Views.HomeView.style.display   = 'none';

    // 1. Get the smaller of width/height from viewport
    let canvasSize = Math.floor(window.innerHeight * 0.7); // 70vh in pixels

    // 2. Make it divisible by Resolution
    canvasSize = canvasSize - (canvasSize % EDITOR.Resolution);

    // 3. Set canvas width/height in pixels
    EDITOR.CANVAS.width  = canvasSize;
    EDITOR.CANVAS.height = canvasSize;

    // 4. Also update CSS to match (optional)
    EDITOR.CANVAS.style.width  = canvasSize + "px";
    EDITOR.CANVAS.style.height = canvasSize + "px";

    let ctx = EDITOR.CANVAS.getContext('2d');
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, EDITOR.CANVAS.width, EDITOR.CANVAS.height);

    DrawGRID();
}



EDITOR.CANVAS.addEventListener('click' , (e => {
    let rect = EDITOR.CANVAS.getBoundingClientRect()
    let ctx = EDITOR.CANVAS.getContext('2d')
    let X = e.clientX - rect.left
    let Y = e.clientY - rect.top
    ctx.fillStyle =PENCOLOR
    let tileSize = Math.floor(EDITOR.CANVAS.width/ EDITOR.Resolution) 

    X = X - (X%tileSize)
    Y = Y - (Y%tileSize)
    ctx.fillRect(X , Y  , tileSize , tileSize)

}))

EDITOR.CANVAS.addEventListener('contextmenu' , (e => {
    let rect = EDITOR.CANVAS.getBoundingClientRect()
    let ctx = EDITOR.CANVAS.getContext('2d')
    let X = e.clientX - rect.left
    let Y = e.clientY - rect.top
    ctx.fillStyle ='grey'
    let tileSize = Math.floor(EDITOR.CANVAS.width/ EDITOR.Resolution) 
    X = X - (X%tileSize)
    Y = Y - (Y%tileSize)
    ctx.fillRect(X , Y  , tileSize , tileSize)
    e.preventDefault()
}))


function DrawColorSelectionGrid(){
const colors = [
    'black',       // outlines
    'white',       // highlights
    'red',         // primary red
    'green',       // primary green
    'blue',        // primary blue
    'yellow',      // bright yellow
    'orange',      // warmth
    'pink',        // soft tones
    'purple',      // shading
    'brown',       // earthy tones
    'lightgray',   // subtle shading
    'darkgray',    // deeper shading
    'cyan',        // bright accent
    'magenta',     // accent
    'lime',        // vibrant green

    // Expanded palette
    'maroon',      // dark red
    'olive',       // muted greenish yellow
    'navy',        // deep blue
    'teal',        // blue-green
    'silver',      // light metallic gray
    'gold',        // bright metallic yellow
    'coral',       // pinkish-orange
    'salmon',      // soft red-orange
    'violet',      // light purple
    'indigo',      // dark purple-blue
    'turquoise',   // bright blue-green
    'beige',       // pale brown
    'khaki',       // muted brownish-yellow
    'orchid',      // medium purple
    'plum',        // muted purple
    'skyblue',     // soft light blue
    'limegreen',   // bright green
    'forestgreen', // darker green
    'sienna',      // reddish-brown
    'chocolate',   // rich brown
    'crimson',     // deep red
    'hotpink',     // vibrant pink
    'darkorange',  // strong orange
    'steelblue',   // cool grayish-blue
    'slategray',   // darker gray-blue
    'mintcream',   // very light green
    'lavender',    // soft purple
    'aliceblue',   // pale blue
    'seagreen',    // muted green
    'tomato',      // bright red-orange
    'peachpuff',   // soft peach
    'ivory',       // off-white
    'linen',       // soft white
];

    for( let color of colors ){
        let span = document.createElement('span')
        span.classList.add('color')
        span.style.background = color
        span.onclick = () => { PENCOLOR = color}
        document.getElementById('colorGrid').appendChild(span)
    }
}

DrawColorSelectionGrid()


document.getElementById("download").addEventListener('click', () => {
    const imageURL = EDITOR.CANVAS.toDataURL('image/png');

    // Create a temporary link element
    const link = document.createElement('a');
    link.href = imageURL;
    link.download = 'PixArtStudio.png'; // file name for download

    // Trigger the download
    link.click();

    // Clean up (optional)
    link.remove();
})


function DrawGRID() {
     let tileSize = Math.floor(EDITOR.CANVAS.width/ EDITOR.Resolution) 
    let ctx = EDITOR.CANVAS.getContext('2d');
    ctx.strokeStyle = 'black';   // ✅ fixed


    for(i= 0; i < EDITOR.Resolution ; i++){
        ctx.moveTo(tileSize * i, 0);
        ctx.lineTo(tileSize * i, EDITOR.CANVAS.width)
        
        ctx.moveTo(0 , tileSize * i);
        ctx.lineTo( EDITOR.CANVAS.width , tileSize*i)
    }
    ctx.stroke();
}


// let GLIDE_STATE = false
// document.getElementById('GLIDE').addEventListener('click', () => {
//     GLIDE_STATE = !GLIDE_STATE
//     document.getElementById("GLIDE").style.opacity = GLIDE_STATE ? 1 : 0.5
// })

// EDITOR.CANVAS.addEventListener('mousemove' , (e) => {
//     if( GLIDE_STATE ){
//         let rect = EDITOR.CANVAS.getBoundingClientRect()
//     let ctx = EDITOR.CANVAS.getContext('2d')
//     let X = e.clientX - rect.left
//     let Y = e.clientY - rect.top
//     ctx.fillStyle = PENCOLOR
//     let tileSize = Math.floor(EDITOR.CANVAS.width/ EDITOR.Resolution) 
//     X = X - (X%tileSize)
//     Y = Y - (Y%tileSize)
//     ctx.fillRect(X , Y  , tileSize , tileSize)
//     e.preventDefault()
//     }
// })

