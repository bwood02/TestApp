import './App.css'

// Remember, all of this is TSX (TypeScript + JSX), converted to React commands by Babel 
const bandNames = [
  {
    name: "Dire Straits", 
    members: "Mark Knopfler, John Illsley, David Knopfler, Pick Withers", 
    formed: 1977},
  {
    name: "R.E.M.", 
    members: "Michael Stipe, Peter Buck, Mike Mills, Bill Berry", 
    formed: 1980
  },
  {
    name: "Collective Soul", 
    members: "Ed Roland, Dean Roland, David Neal, Ross Childress, Shane Evans", 
    formed: 1992
  },
  {
    name: "Traffic",
    members: "Steve Winwood, Jim Capaldi, Chris Wood, Dave Mason",
    formed: 1967
  }
]

function Welcome() {
  return <h1>Criminally Underrated Bands</h1>;
}

// build the info for what one band would look like, then we can use that as a template 
// the params in the function are props that we will use to pass in the info for each band in the array
function Band({name, members, formed}: {name: string, members: string, formed: number}) {

  return (
    <>
      <img/>
      <h2>{name}</h2>
      <h2>Original Members: {members}</h2>
      <h2>Formed: {formed}</h2>
    </>
  );
}

// loop through the bandNames using the spread operator (...) to create a Band component for each band in the array, 
//    using the info from the array as props for each component
function BandList() {
  return (
    <>
      {
        bandNames.map((singleBand) => (
          <Band {...singleBand} />
        ))
      }
    </>
  );
}

// Create a function that will be exported as App
function App() {
  // return the BandList function out of the App function
  return (
    <>
      <Welcome />
      <BandList />    
    </>
  )
}

// Exported here
export default App 
