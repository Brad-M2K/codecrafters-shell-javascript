const readline = require( "readline" );
const Shell = require( "./Shell" );

const user = process.env.USER;
const cwd = process.cwd().split( "/" ).pop();
const green = "\x1b[32m";
const blue = "\x1b[34m";
const reset = "\x1b[0m";

const rl = readline.createInterface( {
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
} );

const shell = new Shell();

if ( user ) {
  rl.setPrompt( `${green}${user} ${blue}~/${cwd}${reset} $ ` );
}

rl.prompt();

rl.on( "line", ( input ) => {
  shell.handleInput( input );
  rl.prompt();
} );
