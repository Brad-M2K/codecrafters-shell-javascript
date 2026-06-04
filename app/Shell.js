const child_process = require( "child_process" );
const fs = require( "fs" );
const { parseInput, findExecutable } = require( "./utils" );

class Shell {
  constructor() {
    this.builtins = new Map( [
      [ "exit", this.exit.bind( this ) ],
      [ "echo", this.echo.bind( this ) ],
      [ "type", this.type.bind( this ) ],
      [ "pwd", this.pwd.bind( this ) ],
      [ "cd", this.cd.bind( this ) ],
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

    this.executeProgram( command, args );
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

  pwd() {
    const cwd = process.cwd();
    console.log( cwd );
  }

  executeProgram( command, args ) {
    try {
      const stdout = child_process.execFileSync( command, args, {
        stdio: "pipe",
        encoding: "utf8",
      } );
      process.stdout.write( stdout );
    } catch ( err ) {
      console.log( err.stderr ?? err.message );
    }
  }

  cd( args ) {
    const requestedPath = args[ 0 ] === "~" ? process.env.HOME : args[ 0 ];

    try {
      process.chdir( requestedPath );
    } catch {
      console.log( `cd: ${args[0]}: No such file or directory` );
    }
  }
}

module.exports = Shell;
