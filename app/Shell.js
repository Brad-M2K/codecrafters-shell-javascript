const child_process = require( "child_process" );
const { parseInput, findExecutable } = require( "./utils" );

class Shell {
  constructor( rl ) {
    this.rl = rl;
    this.builtins = new Map( [
      [ "exit", this.exit.bind( this ) ],
      [ "echo", this.echo.bind( this ) ],
      [ "type", this.type.bind( this ) ],
    ] );
  }

  handleInput( input ) {
    const [ command, ...args ] = parseInput( input );
    const handler = this.builtins.get( command );

    if ( handler ) {
      handler( args );
      return;
    }

    const executablePath = findExecutable( command );

    if ( !executablePath ) {
      this.commandNotFound( command );
      return;
    }

    this.executeProgram( executablePath, args );

    this.rl.prompt();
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
      return;
    }

    const executablePath = findExecutable( targetCommand );

    if ( executablePath ) {
      console.log( `${targetCommand} is ${executablePath}` );
    } else {
      console.log( `${targetCommand}: not found` );
    }
  }

  executeProgram( executablePath, args ) {
    try {
      const stdout = child_process.execFileSync( executablePath, args, {
        stdio: "pipe",
        encoding: "utf8",
      } );
      process.stdout.write( stdout );
    } catch ( err ) {
      process.stderr.write( err.stderr ?? err.message );
    }
  }
}

module.exports = Shell;
