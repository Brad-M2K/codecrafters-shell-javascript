const readline = require( "readline" );
const fs = require( "fs" );

const rl = readline.createInterface( {
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
} );

class Shell {
  constructor( rl ) {
    this.rl = rl;
    this.builtins = new Map( [
      [ "exit", this.exit.bind( this ) ],
      [ "echo", this.echo.bind( this ) ],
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

    const pathValue = process.env.PATH;
    const directories = pathValue.split( ":" );

    if ( validCommand ) {
      console.log( `${targetCommand} is a shell builtin` );
      return;
    }

    for ( const directory of directories ) {
      const fullPath = `${directory}/${targetCommand}`;
      if ( fs.existsSync( fullPath ) ) {
        try {
          fs.accessSync( fullPath, fs.constants.X_OK );

          console.log( `${targetCommand} is ${fullPath}` );
          return;
        } catch {}
      }
    }

    console.log( `${targetCommand}: not found` );
  }
}
const shell = new Shell( rl );

rl.prompt();

rl.on( "line", ( input ) => shell.handleInput( input ) );
