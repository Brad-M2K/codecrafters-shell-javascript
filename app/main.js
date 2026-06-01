const readline = require( "readline" );

const rl = readline.createInterface( {
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
} );

rl.prompt();

function destructureInput( input ) {
  const [ command, ...rest ] = input.split( " " );
  return [ command, ...rest ];
}

rl.on( "line", ( input ) => {
  const [ command, ...rest ] = destructureInput( input );

  if ( command === "exit" ) {
    process.exit();
  } else if ( command === "echo" ) {
    console.log( rest.join( " " ) );
  } else {
    console.log( `${input}: command not found` );
  }
  rl.prompt();
} );
