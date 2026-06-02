const readline = require( "readline" );
const Shell = require( "./Shell" );

const rl = readline.createInterface( {
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
} );

const shell = new Shell( rl );

rl.prompt();

rl.on( "line", ( input ) => {
  shell.handleInput( input );
  rl.prompt();
} );
