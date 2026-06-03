const readline = require( "readline" );
const Shell = require( "./Shell" );
const { updatePrompt } = require( "./utils" );

const rl = readline.createInterface( {
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
} );

const shell = new Shell();

updatePrompt( rl );
rl.prompt();

rl.on( "line", ( input ) => {
  shell.handleInput( input );
  updatePrompt( rl );
  rl.prompt();
} );
