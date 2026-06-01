const readline = require( "readline" );
// NOTE: a class for shell entity with some methods attached woudl work nicely starting refactor fo rlong term gains

const rl = readline.createInterface( {
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
} );

class Shell {
  constructor( rl ) {
    this.rl = rl;
    this.builtins = new Map( [
      [ "echo", this.echo.bind( this ) ],
      [ "exit", this.exit.bind( this ) ],
      [ "type", this.type.bind( this ) ],
    ] );
  }

  parseInput( input ) {
    const [ command, ...rest ] = input.trim().split( /\s+/ );
    return [ command, ...rest ];
  }

  handleInput( input ) {
    const [ command, ...args ] = this.parseInput( input );
    const handler = this.builtins.get( command );

    if ( handler ) handler( args );
    else this.commandNotFound( command );

    rl.prompt();
  }

  commandNotFound( command ) {
    console.log( `${command}: command not found` );
  }

  exit() {
    process.exit();
  }

  echo( input ) {
    console.log( input.join( " " ) );
  }

  type( args ) {
    const targetCommand = args[ 0 ];
    const validCommand = this.builtins.has( targetCommand );
    if ( validCommand ) {
      console.log( `${targetCommand} is a shell builtin` );
    } else {
      console.log( `${targetCommand}: not found` );
    }
  }
}
const shell = new Shell( rl );

rl.prompt();

rl.on( "line", ( input ) => shell.handleInput( input ) );
